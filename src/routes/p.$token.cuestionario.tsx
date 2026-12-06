import { createFileRoute, Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useRef, useState } from "react";
import { getQuestionnaire, markQuestionnaireOpened, saveQuestionnaire } from "@/lib/candidate-presentation.functions";
import { QUESTIONNAIRE } from "@/components/candidate/questionnaire";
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
const inputBase = "w-full rounded-none border-0 border-b bg-transparent px-0 py-3 text-[1.125rem] outline-hidden transition-colors focus:border-b-2 lg:text-[1.25rem]";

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

  return (
    <main className="min-h-dvh" style={{ background: BRAND.paper, color: BRAND.ink }}>
      <header className="px-7 pb-12 pt-7 sm:px-14 sm:pb-16 sm:pt-10" style={{ background: BRAND.ink, color: BRAND.paper }}>
        <Wordmark className="text-[8.6vw] sm:text-5xl" />
        <div className="mx-auto mt-14 max-w-[880px]">
          <h1 style={{ color: BRAND.paper }} className="font-display text-[2.8rem] font-extrabold leading-none tracking-[-0.03em] sm:text-7xl">Cuestionario<RecDot size="0.16em" /></h1>
          <p className="mt-6 max-w-[640px] text-[1.125rem] leading-relaxed sm:text-xl" style={{ color: "rgba(247,246,242,0.75)" }}>
            Puedes responder total o parcialmente. Tus respuestas se guardan solas y puedes volver más tarde con el mismo enlace.
          </p>
        </div>
      </header>

      <form className="mx-auto max-w-[880px] px-7 pb-40 sm:px-14" onSubmit={(e) => { e.preventDefault(); void submit(); }}>
        {QUESTIONNAIRE.map((section, si) => (
          <section key={section.title} className="border-b py-14 sm:py-16" style={{ borderColor: "rgba(13,13,13,0.15)" }}>
            <div className="mb-8 flex items-baseline gap-4">
              <span className="font-mono text-sm" style={{ color: BRAND.red }}>{pad(si + 1)}</span>
              <h2 style={{ color: BRAND.ink }} className="font-display text-[1.9rem] font-extrabold leading-tight tracking-[-0.02em] sm:text-[2.6rem]">{section.title}</h2>
            </div>
            <div className={section.fields.every((f) => f.size === "short") ? "" : "grid gap-10"}>
              <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
                {section.fields.map((f) => {
                  const common = {
                    id: f.id,
                    value: answers[f.id] ?? "",
                    placeholder: f.placeholder,
                    onChange: (e: { target: { value: string } }) => { dirty.current = true; setAnswers((a) => ({ ...a, [f.id]: e.target.value })); },
                    onBlur: () => void persist(false),
                    maxLength: 8000,
                    style: { borderColor: BRAND.ink },
                  };
                  return (
                    <div key={f.id} className={f.size === "short" ? "" : "sm:col-span-2"}>
                      <label htmlFor={f.id} className="block text-[1.0625rem] font-medium leading-snug sm:text-[1.2rem]">{f.label}</label>
                      {f.size === "short" ? (
                        <input {...common} type={f.id === "email" ? "email" : f.id === "telefono" ? "tel" : "text"} className={inputBase} />
                      ) : (
                        <textarea {...common} rows={f.size === "long" ? 7 : 3} className="mt-3 w-full resize-y rounded-none border bg-transparent p-4 text-[1.125rem] leading-relaxed outline-hidden focus:border-2 lg:p-5 lg:text-[1.25rem]" />
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        ))}

        <div className="flex flex-col items-start gap-6 pt-14 sm:flex-row sm:items-center sm:justify-between">
          <button type="submit" disabled={sending}
            className="inline-flex items-center gap-4 rounded-full py-5 pl-8 pr-6 font-display text-xl font-extrabold transition-transform hover:-translate-y-0.5 disabled:opacity-50"
            style={{ background: BRAND.red, color: BRAND.paper }}>
            {sending ? "Enviando…" : "Enviar respuestas"} <span aria-hidden>→</span>
          </button>
          <Link to="/p/$token" params={{ token }} search={{ s: 7 }} className="font-mono text-xs tracking-[0.12em]">← Volver a la presentación</Link>
        </div>
      </form>

      <div className="fixed bottom-4 right-4 font-mono text-[11px] tracking-[0.1em]" aria-live="polite" style={{ color: status === "error" ? BRAND.red : "rgba(13,13,13,0.55)" }}>
        {status === "saving" ? "Guardando…" : status === "saved" ? "Guardado" : status === "error" ? "No se ha podido guardar" : ""}
      </div>
    </main>
  );
}
