import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useCallback, useEffect, useRef, useState } from "react";
import { z } from "zod";
import { getCandidatePresentation, startCandidateVisit, trackCandidateProgress } from "@/lib/candidate-presentation.functions";
import { supabase } from "@/integrations/supabase/client";
import { SLIDES } from "@/components/candidate/slides";
import { BRAND, RecDot, Unavailable, Wordmark } from "@/components/candidate/brand";

export const Route = createFileRoute("/p/$token/")({
  validateSearch: (s: Record<string, unknown>) => z.object({ s: z.coerce.number().optional() }).parse({ s: s["s"] }),
  loader: async ({ params }) => getCandidatePresentation({ data: { token: params.token } }),
  head: () => ({
    meta: [
      { title: "interesante compañía." },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: PresentationPage,
  errorComponent: () => <Unavailable />,
  notFoundComponent: () => <Unavailable />,
});

function PresentationPage() {
  const data = Route.useLoaderData();
  if (!data.available) return <Unavailable />;
  return <Deck />;
}

const startingVisits = new Map<string, Promise<{ visitId: string | null }>>();

function Deck() {
  const { token } = Route.useParams();
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const total = SLIDES.length;
  const idx = Math.min(Math.max(Math.round(search.s ?? 1), 1), total) - 1;
  const slide = SLIDES[idx]!;

  const start = useServerFn(startCandidateVisit);
  const track = useServerFn(trackCandidateProgress);
  const visitRef = useRef<string | null>(null);
  const lastTick = useRef(Date.now());
  const slideRef = useRef(idx + 1);
  slideRef.current = idx + 1;

  const flush = useCallback(() => {
    const visitId = visitRef.current;
    if (!visitId) return;
    const now = Date.now();
    const add = Math.min(600, Math.round((now - lastTick.current) / 1000));
    lastTick.current = now;
    if (document.visibilityState === "hidden" && add === 0) return;
    void track({ data: { token, visitId, slide: slideRef.current, addSeconds: add } }).catch(() => {});
  }, [token, track]);

  useEffect(() => {
    let cancelled = false;
    const key = `cp-visit-${token}`;
    void (async () => {
      // El equipo con sesión iniciada (al revisar el enlace) no cuenta como visita.
      const { data: auth } = await supabase.auth.getSession();
      if (cancelled || auth.session) return;
      let pending = startingVisits.get(token);
      if (!pending) {
        const resumeVisitId = localStorage.getItem(key) ?? undefined;
        pending = start({ data: { token, slide: slideRef.current, resumeVisitId } });
        startingVisits.set(token, pending);
      }
      const r = await pending;
      if (r.visitId) localStorage.setItem(key, r.visitId);
      visitRef.current = r.visitId;
      lastTick.current = Date.now();
    })().catch(() => {});
    const iv = window.setInterval(() => { if (document.visibilityState === "visible") flush(); }, 20000);
    const onVis = () => { if (document.visibilityState === "hidden") flush(); else lastTick.current = Date.now(); };
    document.addEventListener("visibilitychange", onVis);
    return () => { cancelled = true; window.clearInterval(iv); document.removeEventListener("visibilitychange", onVis); };
  }, [token, start, flush]);

  useEffect(() => { flush(); }, [idx, flush]);

  const go = useCallback((n: number) => {
    const t = Math.min(Math.max(n, 1), total);
    void navigate({ search: { s: t }, replace: true });
  }, [navigate, total]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === "PageDown" || e.key === " ") { e.preventDefault(); go(idx + 2); }
      if (e.key === "ArrowLeft" || e.key === "PageUp") { e.preventDefault(); go(idx); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, idx]);

  const touch = useRef<{ x: number; y: number } | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  useEffect(() => { scrollRef.current?.scrollTo({ top: 0 }); }, [idx]);

  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <main
      className="relative h-dvh overflow-hidden lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]"
      style={{ background: BRAND.paper, color: BRAND.ink }}
      onTouchStart={(e) => { const t = e.touches[0]; if (t) touch.current = { x: t.clientX, y: t.clientY }; }}
      onTouchEnd={(e) => {
        const s = touch.current; const t = e.changedTouches[0]; touch.current = null;
        if (!s || !t) return;
        const dx = t.clientX - s.x; const dy = t.clientY - s.y;
        if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) go(dx < 0 ? idx + 2 : idx);
      }}
    >
      {/* Panel negro: logotipo grande, número y título */}
      <section className="hidden h-dvh flex-col justify-between p-12 xl:p-16 lg:flex" style={{ background: BRAND.ink, color: BRAND.paper }}>
        <Wordmark className="text-[3.4vw]" />
        <div key={`n${idx}`} className="animate-in fade-in slide-in-from-bottom-4 duration-700">
          <div className="font-display text-[5vw] font-extrabold leading-[0.8] tracking-[-0.06em]">
            {pad(idx + 1)}<RecDot size="0.14em" />
          </div>
          <h1 style={{ color: BRAND.paper }} className="mt-8 font-display text-[3.4vw] font-normal leading-[1] tracking-[-0.035em]">{slide.title}</h1>
        </div>
      </section>

      {/* Contenido */}
      <div ref={scrollRef} className="h-dvh overflow-y-auto pb-28 lg:pb-0">
        <section className="flex flex-col gap-10 px-7 pb-10 pt-8 lg:hidden" style={{ background: BRAND.ink, color: BRAND.paper }}>
          <Wordmark className="text-[8.7vw]" />
          <div key={`m${idx}`} className="animate-in fade-in duration-500">
            <div className="font-display text-[34vw] font-extrabold leading-[0.8] tracking-[-0.06em]">
              {pad(idx + 1)}<RecDot size="0.14em" />
            </div>
            <h1 style={{ color: BRAND.paper }} className="mt-6 font-display font-normal text-[11vw] leading-[1] tracking-[-0.035em]">{slide.title}</h1>
          </div>
        </section>

        <article key={idx} className="mx-auto flex min-h-full max-w-[600px] lg:max-w-none flex-col justify-center px-7 py-12 animate-in fade-in duration-700 lg:px-[6vw] lg:py-[8vh]">
          <div className="space-y-6 lg:space-y-[2.2vh]">
            {slide.blocks.map((b, i) => {
              if (b.kind === "lead") return (
                <p key={i} className="font-display text-[1.6rem] font-normal leading-[1.18] tracking-[-0.02em] lg:text-[max(2.6rem,2.7vw)]">{rich(b.text)}</p>
              );
              if (b.kind === "list") return (
                <ul key={i} className="divide-y" style={{ borderColor: BRAND.ink }}>
                  {b.items.map((it, j) => (
                    <li key={it} className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-2 py-4 text-[1.0625rem] leading-relaxed lg:text-[max(1.375rem,1.45vw)]" style={{ borderColor: "rgba(13,13,13,0.15)" }}>
                      <span className="font-mono text-xs pt-1.5" style={{ color: BRAND.red }}>{pad(j + 1)}</span>
                      <span>{rich(it)}</span>
                    </li>
                  ))}
                </ul>
              );
              return <p key={i} className="text-[1.0625rem] leading-[1.6] lg:text-[max(1.375rem,1.55vw)]" style={{ color: "rgba(13,13,13,0.78)" }}>{rich(b.text)}</p>;
            })}
          </div>
          {slide.cta && (
            <div className="mt-12">
              <Link
                to="/p/$token/cuestionario"
                params={{ token }}
                className="group inline-flex items-center gap-4 rounded-full py-5 pl-8 pr-6 font-display text-xl font-extrabold transition-transform hover:-translate-y-0.5"
                style={{ background: BRAND.ink, color: BRAND.paper }}
              >
                Ir al cuestionario
                <span className="inline-block h-3 w-3 rounded-full" style={{ background: BRAND.red }} />
              </Link>
            </div>
          )}
        </article>
      </div>

      {/* Navegación */}
      <footer className="absolute inset-x-0 bottom-0 px-7 pb-6 pt-4 lg:left-[41.666%] lg:px-16 lg:pb-10" style={{ background: `linear-gradient(to top, ${BRAND.paper} 70%, transparent)` }}>
        <div className="mx-auto flex max-w-[600px] lg:max-w-none lg:px-[6vw] items-center gap-5">
          <span className="font-mono text-xs tracking-[0.12em]" aria-live="polite">
            <span style={{ color: BRAND.red }}>{pad(idx + 1)}</span>/{pad(total)}
          </span>
          <div className="flex flex-1 gap-1.5" role="progressbar" aria-valuemin={1} aria-valuemax={total} aria-valuenow={idx + 1}>
            {SLIDES.map((_, i) => (
              <button key={i} type="button" onClick={() => go(i + 1)} aria-label={`Ir a ${i + 1}`}
                className="h-1 flex-1 rounded-full transition-colors"
                style={{ background: i === idx ? BRAND.red : i < idx ? BRAND.ink : "rgba(13,13,13,0.15)" }} />
            ))}
          </div>
          <button type="button" onClick={() => go(idx)} disabled={idx === 0} aria-label="Anterior"
            className="flex h-11 w-11 items-center justify-center rounded-full border font-mono text-lg disabled:opacity-25" style={{ borderColor: BRAND.ink }}>←</button>
          <button type="button" onClick={() => go(idx + 2)} disabled={idx === total - 1} aria-label="Siguiente"
            className="flex h-11 w-11 items-center justify-center rounded-full font-mono text-lg disabled:opacity-25" style={{ background: BRAND.ink, color: BRAND.paper }}>→</button>
        </div>
      </footer>
    </main>
  );
}

function rich(text: string) {
  return text.split(/(Interesante Compañía)/g).map((part, i) =>
    part === "Interesante Compañía" ? <strong key={i} className="font-extrabold">{part}</strong> : part,
  );
}
