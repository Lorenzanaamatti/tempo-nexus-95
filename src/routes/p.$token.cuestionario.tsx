import { createFileRoute, Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useRef, useState } from "react";
import { getQuestionnaire, markQuestionnaireOpened, saveQuestionnaire } from "@/lib/candidate-presentation.functions";
import { VISIBLE_QUESTIONNAIRE } from "@/components/candidate/questionnaire";
import { BRAND, RecDot, Unavailable, Wordmark } from "@/components/candidate/brand";

export const Route = createFileRoute("/p/$token/cuestionario")({
  loader: async ({ params }) => {
    if (!/^[a-f0-9]{64}$/.test(params.token)) return { available: false as const };
    const opened = await markQuestionnaireOpened({ data: { token: params.token } });
    if (!opened.available) return { available: false as const };
    return getQuestionnaire({ data: { token: params.token } });
  },
  head: () => ({ meta: [{ title: "Cuestionario · interesante compañía." }, { name: "robots", content: "noindex, nofollow" }] }),
  component: Page,
  errorComponent: () => <Unavailable />,
  notFoundComponent: () => <Unavailable />,
});

const pad = (n: number) => String(n).padStart(2, "0");
const boxBase = "mt-3 w-full rounded-none border bg-white px-4 py-3 text-[1.0625rem] leading-relaxed outline-hidden transition-colors focus:border-2 lg:text-[1.2rem]";
const kicker = "font-mono text-[0.75rem] uppercase tracking-[0.18em] lg:text-[0.85rem]";

function Page() {
  const data = Route.useLoaderData();
  if (!data.available) return <Unavailable />;
  return <Form initial={data.answers} initialSubmitted={data.submittedAt} />;
}

function Form({ initial, initialSubmitted }: { initial: Record<string, string>; initialSubmitted: string | null }) {
  const { token } = Route.useParams();
  const save = useServerFn(saveQuestionnaire);
  const [answers, setAnswers] = useState<Record<string, string>>(initial);
  const [status, setStatus] = useState<"idle" | "saving" | "saved" | "error">("idle");
  const [sent, setSent] = useState(!!initialSubmitted);
  const [sending, setSending] = useState(false);
  const dirty = useRef(false);

  const persist = async (submit: boolean) => {
    if (!submit && !dirty.current) return;
    dirty.current = false;
    if (!submit) setStatus("saving");
    try {
      const r = await save({ data: { token, answers, submit } });
      if (!r.ok) throw new Error();
      setStatus("saved");
      return true;
    } catch {
      setStatus("error");
      return false;
    }
  };

  const submit = async () => {
    setSending(true);
    const ok = await persist(true);
    setSending(false);
    if (ok) { setSent(true); window.scrollTo({ top: 0 }); }
  };

  if (sent) {
    return (
      <main className="flex min-h-dvh flex-col px-7 py-7 sm:px-14 sm:py-10" style={{ background: BRAND.ink, color: BRAND.paper }}>
        <Wordmark className="text-[8.6vw] sm:text-5xl" />
        <div className="mx-auto flex w-full max-w-[760px] flex-1 flex-col justify-center gap-8">
          <h1 style={{ color: BRAND.paper }} className="font-display text-[2.6rem] font-extrabold leading-none tracking-[-0.03em] sm:text-7xl">Gracias<RecDot size="0.16em" /></h1>
          <p className="text-[1.25rem] leading-relaxed sm:text-2xl">Hemos recibido tus respuestas. Las revisaremos para preparar nuestra reunión.</p>
          <button type="button" onClick={() => setSent(false)} className="self-start font-mono text-xs tracking-[0.12em] underline underline-offset-4">Revisar o completar mis respuestas</button>
        </div>
      </main>
    );
  }

  const total = VISIBLE_QUESTIONNAIRE.length;
  return (
    <main className="min-h-dvh" style={{ background: BRAND.paper, color: BRAND.ink }}>
      <header className="px-7 pb-14 pt-8 sm:px-14 lg:px-[6.5vw] lg:pb-20 lg:pt-12">
        <Wordmark className="text-[8vw] sm:text-4xl" />
        <p className={`mt-14 ${kicker}`} style={{ color: BRAND.red }}>08 · Cuestionario</p>
        <h1 style={{ color: BRAND.ink }} className="mt-5 font-display text-[2.6rem] font-extrabold leading-[1] tracking-[-0.035em] sm:text-6xl lg:text-[max(3.6rem,4.4vw)]">Cuestionario profesional<RecDot size="0.17em" /></h1>
        <p className="mt-7 max-w-[60ch] text-[1.1rem] leading-relaxed lg:text-[1.3rem]" style={{ color: "rgba(13,13,13,0.75)" }}>
          Queremos comprender mejor quién eres profesionalmente, qué posición ocupas hoy en el mercado, cuáles son tus objetivos a medio plazo y tus preferencias.
        </p>
        <p className={`mt-10 leading-[2] ${kicker}`} style={{ color: "rgba(13,13,13,0.6)" }}>
          {VISIBLE_QUESTIONNAIRE.map((sec, i) => `${pad(i + 1)} ${sec.title}`).join(" · ")}
        </p>
        <p className="mt-6 text-sm" style={{ color: "rgba(13,13,13,0.6)" }}>Puedes responder total o parcialmente. Tus respuestas se guardan solas y puedes volver más tarde con el mismo enlace.</p>
      </header>

      <form className="px-7 pb-40 sm:px-14 lg:px-[6.5vw]" onSubmit={(e) => { e.preventDefault(); void submit(); }}>
        {VISIBLE_QUESTIONNAIRE.map((section, si) => (
          <section key={section.title} className="border-t py-14 lg:py-20" style={{ borderColor: "rgba(13,13,13,0.15)" }}>
            <p className={kicker} style={{ color: BRAND.red }}>Cuestionario · {pad(si + 1)} / {pad(total)}</p>
            <h2 style={{ color: BRAND.ink }} className="mt-4 mb-10 font-display text-[2rem] font-extrabold leading-tight tracking-[-0.03em] sm:text-[2.8rem] lg:text-[max(2.8rem,3vw)]">{section.title}<RecDot size="0.17em" /></h2>
            <div className="grid gap-x-10 gap-y-8 lg:grid-cols-2">
              {section.fields.map((f, fi) => {
                const common = {
                  id: f.id,
                  value: answers[f.id] ?? "",
                  placeholder: f.placeholder,
                  onChange: (e: { target: { value: string } }) => { dirty.current = true; setAnswers((a) => ({ ...a, [f.id]: e.target.value })); },
                  onBlur: () => void persist(false),
                  maxLength: 8000,
                  style: { borderColor: "rgba(13,13,13,0.2)" },
                };
                return (
                  <div key={f.id} className={f.size === "long" ? "lg:col-span-2" : ""}>
                    <label htmlFor={f.id} className="block text-[1.0625rem] leading-snug lg:text-[1.15rem]">
                      <span style={{ color: BRAND.red }}>{fi + 1}.</span> {f.label}
                    </label>
                    {f.size === "short" ? (
                      <input {...common} type={f.id === "email" ? "email" : f.id === "telefono" ? "tel" : "text"} className={boxBase} onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); const els = Array.from(e.currentTarget.form?.querySelectorAll<HTMLElement>("input, textarea") ?? []); els[els.indexOf(e.currentTarget) + 1]?.focus(); } }} />
                    ) : (
                      <textarea {...common} rows={f.size === "long" ? 7 : 3} className={`${boxBase} resize-y`} />
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        ))}

        <div className="flex flex-col items-start gap-6 border-t pt-14 sm:flex-row sm:items-center sm:justify-between" style={{ borderColor: "rgba(13,13,13,0.15)" }}>
          <button type="submit" disabled={sending}
            className="inline-flex items-center gap-4 rounded-full py-5 pl-8 pr-6 font-display text-xl font-extrabold transition-transform hover:-translate-y-0.5 disabled:opacity-50"
            style={{ background: BRAND.ink, color: BRAND.paper }}>
            {sending ? "Enviando…" : "Enviar respuestas"} <span aria-hidden>→</span>
          </button>
          <Link to="/p/$token" params={{ token }} search={{ s: 8 }} className="font-mono text-xs tracking-[0.12em]">← Volver a la presentación</Link>
        </div>
        <p className={`mt-16 ${kicker}`} style={{ color: "rgba(13,13,13,0.6)" }}>Gracias · hola@interesante.es</p>
      </form>

      <div className="fixed bottom-4 right-4 font-mono text-[11px] tracking-[0.1em]" aria-live="polite" style={{ color: status === "error" ? BRAND.red : "rgba(13,13,13,0.55)" }}>
        {status === "saving" ? "Guardando…" : status === "saved" ? "Guardado" : status === "error" ? "No se ha podido guardar" : ""}
      </div>
    </main>
  );
}
