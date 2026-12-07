import { supabase } from "@/integrations/supabase/client";

export type CandidateProspectChoice = {
  id: string;
  nombre: string;
  rol: string | null;
  ciudad: string | null;
  pais: string | null;
  estado: string;
};

export type ProspectPresentation = {
  id: string;
  token: string;
  active: boolean;
  roster_prospect_id: string | null;
  questionnaire_status: string;
  questionnaire_submitted_at: string | null;
};

export function questionnaireBadge(presentation: Pick<ProspectPresentation, "questionnaire_status"> | null | undefined) {
  if (!presentation) return null;
  if (presentation.questionnaire_status === "terminado") return "Cuestionario recibido";
  if (presentation.questionnaire_status === "empezado") return "Cuestionario en curso";
  return "Presentación creada";
}

export function prospectsWithoutPresentation<T extends { id: string }>(
  prospects: T[],
  presentations: { roster_prospect_id: string | null }[],
) {
  const linked = new Set(presentations.map((row) => row.roster_prospect_id).filter(Boolean));
  return prospects.filter((prospect) => !linked.has(prospect.id));
}

/** Crea o reutiliza la única presentación de una ficha previa de «Quiero fichar a». */
export async function getOrCreateProspectPresentation(
  prospect: { id: string; nombre: string },
  details?: { email?: string; notes?: string },
) {
  const existing = await supabase
    .from("candidate_presentations")
    .select("token")
    .eq("roster_prospect_id", prospect.id)
    .maybeSingle();
  if (existing.error) throw existing.error;
  if (existing.data) return { token: existing.data.token, created: false };

  const inserted = await supabase
    .from("candidate_presentations")
    .insert({
      name: prospect.nombre,
      email: details?.email?.trim() || null,
      notes: details?.notes?.trim() || null,
      roster_prospect_id: prospect.id,
    })
    .select("token")
    .single();
  if (inserted.error) throw inserted.error;
  return { token: inserted.data.token, created: true };
}
