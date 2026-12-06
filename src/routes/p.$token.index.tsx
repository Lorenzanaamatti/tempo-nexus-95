import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useCallback, useEffect, useRef, useState } from "react";
import { z } from "zod";
import { getCandidatePresentation, startCandidateVisit, trackCandidateProgress } from "@/lib/candidate-presentation.functions";
import { SLIDES } from "@/components/candidate/slides";
import { BRAND, BrandLogo, Unavailable } from "@/components/candidate/brand";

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
    start({ data: { token, slide: slideRef.current } })
      .then((r) => { if (!cancelled) { visitRef.current = r.visitId; lastTick.current = Date.now(); } })
      .catch(() => {});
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
      className="flex h-dvh flex-col overflow-hidden"
      style={{ background: BRAND.paper, color: BRAND.ink }}
      onTouchStart={(e) => { const t = e.touches[0]; if (t) touch.current = { x: t.clientX, y: t.clientY }; }}
      onTouchEnd={(e) => {
        const s = touch.current; const t = e.changedTouches[0]; touch.current = null;
        if (!s || !t) return;
        const dx = t.clientX - s.x; const dy = t.clientY - s.y;
        if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) go(dx < 0 ? idx + 2 : idx);
      }}
    >
      <header className="flex shrink-0 items-center justify-between px-7 pt-7 sm:px-14 sm:pt-10">
        <BrandLogo />
        <span className="font-mono text-xs tracking-[0.12em]" aria-live="polite">
          <span style={{ color: BRAND.red }}>{pad(idx + 1)}</span> / {pad(total)}
        </span>
      </header>

      <div ref={scrollRef} className="min-h-0 flex-1 overflow-y-auto px-7 sm:px-14">
        <article key={idx} className="mx-auto flex min-h-full max-w-[680px] flex-col justify-center py-10 animate-in fade-in duration-500">
          <p className="mb-5 font-mono text-xs uppercase tracking-[0.18em]">
            <span style={{ color: BRAND.red }}>●</span> {slide.kicker}
          </p>
          <h1 className="mb-8 font-display text-[2.6rem] font-extrabold leading-[1.02] tracking-[-0.03em] sm:text-6xl">
            {slide.title}<span style={{ color: BRAND.red }}>.</span>
          </h1>
          <div className="space-y-5">
            {slide.blocks.map((b, i) => {
              if (b.kind === "lead") return <p key={i} className="font-display text-xl leading-snug sm:text-2xl">{b.text}</p>;
              if (b.kind === "list") return (
                <ul key={i} className="space-y-3 border-l pl-5" style={{ borderColor: BRAND.ink }}>
                  {b.items.map((it) => <li key={it} className="text-[1.0625rem] leading-relaxed">{it}</li>)}
                </ul>
              );
              return <p key={i} className="text-[1.0625rem] leading-relaxed opacity-85">{b.text}</p>;
            })}
          </div>
          {slide.cta && (
            <div className="mt-10">
              <Link
                to="/p/$token/cuestionario"
                params={{ token }}
                className="inline-flex items-center rounded-full px-7 py-4 font-display text-lg font-extrabold transition-opacity hover:opacity-85"
                style={{ background: BRAND.ink, color: BRAND.paper }}
              >
                Ir al cuestionario<span style={{ color: BRAND.red }}>.</span>
              </Link>
            </div>
          )}
        </article>
      </div>

      <footer className="shrink-0 px-7 pb-7 sm:px-14 sm:pb-10">
        <div className="mx-auto flex max-w-[680px] items-center gap-5">
          <button type="button" onClick={() => go(idx)} disabled={idx === 0} aria-label="Anterior"
            className="font-mono text-2xl leading-none disabled:opacity-20">←</button>
          <div className="flex flex-1 gap-1.5" role="progressbar" aria-valuemin={1} aria-valuemax={total} aria-valuenow={idx + 1}>
            {SLIDES.map((_, i) => (
              <button key={i} type="button" onClick={() => go(i + 1)} aria-label={`Ir a ${i + 1}`}
                className="h-[3px] flex-1 rounded-full transition-colors"
                style={{ background: i <= idx ? BRAND.ink : "rgba(13,13,13,0.15)" }} />
            ))}
          </div>
          <button type="button" onClick={() => go(idx + 2)} disabled={idx === total - 1} aria-label="Siguiente"
            className="font-mono text-2xl leading-none disabled:opacity-20">→</button>
        </div>
      </footer>
    </main>
  );
}
