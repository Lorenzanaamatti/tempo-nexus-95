import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useCallback, useEffect, useRef, useState } from "react";
import { z } from "zod";
import { getCandidatePresentation, startCandidateVisit, trackCandidateProgress } from "@/lib/candidate-presentation.functions";
import { supabase } from "@/integrations/supabase/client";
import { SLIDES, isDark } from "@/components/candidate/slides";
import { DeckSlide } from "@/components/candidate/deck-slide";
import { BRAND, Unavailable } from "@/components/candidate/brand";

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
  const dark = isDark(slide);
  const fg = dark ? BRAND.paper : BRAND.ink;
  const bg = dark ? BRAND.ink : BRAND.paper;

  return (
    <main
      className="relative h-dvh overflow-hidden transition-colors duration-500"
      style={{ background: bg, color: fg }}
      onTouchStart={(e) => { const t = e.touches[0]; if (t) touch.current = { x: t.clientX, y: t.clientY }; }}
      onTouchEnd={(e) => {
        const s = touch.current; const t = e.changedTouches[0]; touch.current = null;
        if (!s || !t) return;
        const dx = t.clientX - s.x; const dy = t.clientY - s.y;
        if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) go(dx < 0 ? idx + 2 : idx);
      }}
    >
      <div ref={scrollRef} className="h-dvh overflow-y-auto">
        <article key={idx} className="flex min-h-full flex-col justify-center px-7 pb-32 pt-10 animate-in fade-in duration-700 lg:px-[6.5vw] lg:pb-[13vh] lg:pt-[8vh]">
          <DeckSlide
            slide={slide}
            cta={
              <Link
                to="/p/$token/cuestionario"
                params={{ token }}
                className="group inline-flex items-center gap-4 rounded-full py-5 pl-8 pr-6 font-display text-xl font-extrabold transition-transform hover:-translate-y-0.5"
                style={{ background: BRAND.ink, color: BRAND.paper }}
              >
                Ir al cuestionario <span aria-hidden>→</span>
              </Link>
            }
          />
        </article>
      </div>

      {/* Navegación */}
      <footer className="absolute inset-x-0 bottom-0 px-7 pb-6 pt-6 lg:px-[6.5vw] lg:pb-8" style={{ background: `linear-gradient(to top, ${bg} 65%, transparent)` }}>
        <div className="flex items-center gap-5">
          <span className="font-mono text-xs tracking-[0.12em]" aria-live="polite">
            <span style={{ color: BRAND.red }}>{pad(idx + 1)}</span>/{pad(total)}
          </span>
          <div className="flex flex-1 gap-1.5" role="progressbar" aria-valuemin={1} aria-valuemax={total} aria-valuenow={idx + 1}>
            {SLIDES.map((_, i) => (
              <button key={i} type="button" onClick={() => go(i + 1)} aria-label={`Ir a ${i + 1}`}
                className="h-1 flex-1 rounded-full transition-colors"
                style={{ background: i === idx ? BRAND.red : i < idx ? fg : dark ? "rgba(247,246,242,0.2)" : "rgba(13,13,13,0.15)" }} />
            ))}
          </div>
          <button type="button" onClick={() => go(idx)} disabled={idx === 0} aria-label="Anterior"
            className="flex h-11 w-11 items-center justify-center rounded-full border font-mono text-lg disabled:opacity-25" style={{ borderColor: fg }}>←</button>
          <button type="button" onClick={() => go(idx + 2)} disabled={idx === total - 1} aria-label="Siguiente"
            className="flex h-11 w-11 items-center justify-center rounded-full font-mono text-lg disabled:opacity-25" style={{ background: fg, color: bg }}>→</button>
        </div>
      </footer>
    </main>
  );
}
