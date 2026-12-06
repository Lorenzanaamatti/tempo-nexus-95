// Presentación privada a candidatos: acceso solo por token, sin sesión.
// Nunca se exponen datos de otros candidatos: todo se filtra por token exacto.
import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import type { Json } from "@/integrations/supabase/types";
import { answerTimes, nextSubmissions } from "@/lib/candidate-questionnaire-times";

const tokenSchema = z.string().regex(/^[a-f0-9]{64}$/);
export const TOTAL_SLIDES = 7;

async function findActive(token: string) {
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const { data } = await supabaseAdmin
    .from("candidate_presentations")
    .select("id, name, active, max_slide, total_seconds, visit_count, first_access_at, questionnaire_status, questionnaire_answers, questionnaire_answers_at, questionnaire_submissions")
    .eq("token", token)
    .maybeSingle();
  if (!data || !data.active) return null;
  return { row: data, db: supabaseAdmin };
}

export const getCandidatePresentation = createServerFn({ method: "GET" })
  .inputValidator((d: unknown) => z.object({ token: z.string().max(200) }).parse(d))
  .handler(async ({ data }) => {
    const parsed = tokenSchema.safeParse(data.token);
    if (!parsed.success) return { available: false as const };
    const found = await findActive(parsed.data);
    if (!found) return { available: false as const };
    return { available: true as const, name: found.row.name };
  });

export const startCandidateVisit = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => z.object({ token: tokenSchema, slide: z.number().int().min(1).max(TOTAL_SLIDES), resumeVisitId: z.string().uuid().optional() }).parse(d))
  .handler(async ({ data }) => {
    const found = await findActive(data.token);
    if (!found) return { visitId: null };
    const { row, db } = found;
    const now = new Date().toISOString();
    // Recargas, vuelta atrás o reaperturas en el mismo navegador no cuentan como visita nueva.
    if (data.resumeVisitId) {
      const { data: prev } = await db
        .from("candidate_presentation_visits")
        .select("id")
        .eq("id", data.resumeVisitId)
        .eq("presentation_id", row.id)
        .maybeSingle();
      if (prev) return { visitId: prev.id };
    }
    const { data: visit } = await db
      .from("candidate_presentation_visits")
      .insert({ presentation_id: row.id, max_slide: data.slide })
      .select("id")
      .single();
    await db
      .from("candidate_presentations")
      .update({
        first_access_at: row.first_access_at ?? now,
        last_access_at: now,
        visit_count: row.visit_count + 1,
        max_slide: Math.max(row.max_slide, data.slide),
        updated_at: now,
      })
      .eq("id", row.id);
    return { visitId: visit?.id ?? null };
  });

export const trackCandidateProgress = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) =>
    z.object({
      token: tokenSchema,
      visitId: z.string().uuid(),
      slide: z.number().int().min(1).max(TOTAL_SLIDES),
      addSeconds: z.number().int().min(0).max(600),
    }).parse(d),
  )
  .handler(async ({ data }) => {
    const found = await findActive(data.token);
    if (!found) return { ok: false };
    const { row, db } = found;
    const now = new Date().toISOString();
    const { data: visit } = await db
      .from("candidate_presentation_visits")
      .select("id, max_slide, seconds")
      .eq("id", data.visitId)
      .eq("presentation_id", row.id)
      .maybeSingle();
    if (!visit) return { ok: false };
    await db
      .from("candidate_presentation_visits")
      .update({ last_seen_at: now, max_slide: Math.max(visit.max_slide, data.slide), seconds: visit.seconds + data.addSeconds })
      .eq("id", visit.id);
    await db
      .from("candidate_presentations")
      .update({
        last_access_at: now,
        max_slide: Math.max(row.max_slide, data.slide),
        total_seconds: row.total_seconds + data.addSeconds,
        updated_at: now,
      })
      .eq("id", row.id);
    return { ok: true };
  });

export const markQuestionnaireOpened = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => z.object({ token: tokenSchema }).parse(d))
  .handler(async ({ data }) => {
    const found = await findActive(data.token);
    if (!found) return { available: false };
    if (found.row.questionnaire_status === "sin_empezar") {
      await found.db
        .from("candidate_presentations")
        .update({ questionnaire_status: "empezado", updated_at: new Date().toISOString() })
        .eq("id", found.row.id);
    }
    return { available: true };
  });

const answersSchema = z.record(z.string().max(40), z.string().max(8000));

export const getQuestionnaire = createServerFn({ method: "GET" })
  .inputValidator((d: unknown) => z.object({ token: tokenSchema }).parse(d))
  .handler(async ({ data }) => {
    const found = await findActive(data.token);
    if (!found) return { available: false as const };
    const { data: q } = await found.db
      .from("candidate_presentations")
      .select("questionnaire_answers, questionnaire_submitted_at")
      .eq("id", found.row.id)
      .single();
    return {
      available: true as const,
      answers: (q?.questionnaire_answers ?? {}) as Record<string, string>,
      submittedAt: q?.questionnaire_submitted_at ?? null,
    };
  });

export const saveQuestionnaire = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => z.object({ token: tokenSchema, answers: answersSchema, submit: z.boolean() }).parse(d))
  .handler(async ({ data }) => {
    const { QUESTION_IDS } = await import("@/components/candidate/questionnaire");
    const found = await findActive(data.token);
    if (!found) return { ok: false };
    const { row, db } = found;
    const clean: Record<string, string> = {};
    for (const id of QUESTION_IDS) {
      const v = data.answers[id]?.trim();
      if (v) clean[id] = v;
    }
    const now = new Date().toISOString();
    const prevAnswers = (row.questionnaire_answers ?? {}) as Record<string, string>;
    const prevAt = (row.questionnaire_answers_at ?? {}) as Record<string, string>;
    // Cada respuesta guarda la hora en que se escribió o corrigió por última vez.
    const answersAt = answerTimes(prevAnswers, prevAt, clean, now);
    const history = Array.isArray(row.questionnaire_submissions) ? (row.questionnaire_submissions as Json[]) : [];
    const submissions = nextSubmissions(history, { at: now, answers: clean });
    await db
      .from("candidate_presentations")
      .update({
        questionnaire_answers: clean,
        questionnaire_answers_at: answersAt,
        ...(data.submit ? { questionnaire_status: "terminado", questionnaire_submitted_at: now, questionnaire_submissions: submissions } : row.questionnaire_status === "terminado" ? {} : { questionnaire_status: "empezado" }),
        updated_at: now,
      })
      .eq("id", row.id);
    return { ok: true, submittedAt: data.submit ? now : null };
  });
