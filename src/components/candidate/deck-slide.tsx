import type { ReactNode } from "react";
import { BRAND, RecDot, Wordmark } from "@/components/candidate/brand";
import type { Item, Slide } from "@/components/candidate/slides";

/** Negrita siempre en «Interesante Compañía». */
export function rich(text: string): ReactNode {
  return text.split(/(Interesante Compañía)/g).map((part, i) =>
    part === "Interesante Compañía" ? <strong key={i} className="font-extrabold">{part}</strong> : part,
  );
}

const kickerCls = "font-mono text-[0.75rem] uppercase tracking-[0.18em] lg:text-[max(0.85rem,0.8vw)]";
const titleCls = "font-display font-extrabold leading-[1.02] tracking-[-0.035em] text-[2.4rem] lg:text-[max(3.4rem,3.9vw)]";
const bodyCls = "text-[1.05rem] leading-[1.5] lg:text-[max(1.15rem,1.2vw)]";
const itemTitleCls = "font-display font-extrabold leading-[1.1] tracking-[-0.02em] text-[1.45rem] lg:text-[max(1.6rem,1.75vw)]";

/** Sello «int.»: círculo hueso con letras negras y punto rojo. */
export function Seal({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex aspect-square items-center justify-center rounded-full ${className}`} style={{ background: BRAND.paper, color: BRAND.ink }}>
      <span className="font-display font-extrabold leading-none tracking-[-0.04em] text-[0.32em]">int<RecDot size="0.22em" /></span>
    </span>
  );
}

function Title({ text, color }: { text: string; color: string }) {
  const cut = text.lastIndexOf(" ");
  return <h1 className={titleCls} style={{ color }}>{text.slice(0, cut + 1)}<span className="whitespace-nowrap">{text.slice(cut + 1)}<RecDot size="0.17em" /></span></h1>;
}

function Head({ slide, fg }: { slide: Exclude<Slide, { layout: "cover" }>; fg: string }) {
  return (
    <>
      <p className={kickerCls} style={{ color: BRAND.red }}>{slide.kicker}</p>
      <div className="mt-6 max-w-5xl lg:mt-[3vh]"><Title text={slide.title} color={fg} /></div>
    </>
  );
}

function Body({ lines, muted }: { lines: string[]; muted: string }) {
  return <div className="mt-3 space-y-3">{lines.map((l) => <p key={l} className={bodyCls} style={{ color: muted }}>{rich(l)}</p>)}</div>;
}

function Card({ item }: { item: Item }) {
  const dark = item.dark === true;
  return (
    <div className="flex flex-col p-6 lg:p-[2vw]" style={{ background: dark ? BRAND.ink : "#FFFFFF", color: dark ? BRAND.paper : BRAND.ink }}>
      {item.kicker && <p className={kickerCls} style={{ color: BRAND.red }}>{item.kicker}</p>}
      <h2 className={`mt-4 ${itemTitleCls}`} style={{ color: dark ? BRAND.paper : BRAND.ink }}>{item.title}</h2>
      <Body lines={item.body} muted={dark ? "rgba(247,246,242,0.82)" : "rgba(13,13,13,0.75)"} />
    </div>
  );
}

export function DeckSlide({ slide, cta }: { slide: Slide; cta: ReactNode }) {
  const dark = "dark" in slide && slide.dark === true;
  const fg = dark ? BRAND.paper : BRAND.ink;
  const muted = dark ? "rgba(247,246,242,0.78)" : "rgba(13,13,13,0.75)";
  const line = dark ? "rgba(247,246,242,0.35)" : "rgba(13,13,13,0.85)";

  if (slide.layout === "cover") {
    return (
      <div className="flex min-h-full flex-col justify-between gap-12 py-2">
        <div className="flex items-start justify-between gap-4">
          <p className={kickerCls} style={{ color: muted }}>{slide.kicker}</p>
          <p className={kickerCls} style={{ color: muted }}>{slide.topRight}</p>
        </div>
        <div>
          <Seal className="w-24 text-[6rem] lg:w-[9vw] lg:text-[9vw]" />
          <div className="mt-8 lg:mt-[4vh]"><Wordmark className="text-[8.4vw] lg:text-[8.6vw]" color={BRAND.paper} /></div>
        </div>
        <p className={kickerCls} style={{ color: muted }}>{slide.footer}</p>
      </div>
    );
  }

  if (slide.layout === "people") {
    return (
      <div className="grid gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-[6vw]">
        <div className="flex flex-col justify-between gap-10">
          <Head slide={slide} fg={fg} />
          <p className={`max-w-[46ch] ${bodyCls}`} style={{ color: muted }}>{rich(slide.intro)}</p>
        </div>
        <div className="flex flex-col justify-center gap-10">
          {slide.items.map((p) => (
            <div key={p.title} className="border-t pt-6" style={{ borderColor: line }}>
              <h2 className={itemTitleCls} style={{ color: fg }}>{p.title}</h2>
              <p className={`mt-2 ${kickerCls}`} style={{ color: BRAND.red }}>{p.kicker}</p>
              <Body lines={p.body} muted={muted} />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (slide.layout === "cards") {
    const four = slide.items.length === 4;
    return (
      <div>
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] lg:items-end lg:gap-[4vw]">
          <div><Head slide={slide} fg={fg} /></div>
          {slide.tags.length === 0 && <p className={bodyCls} style={{ color: muted }}>{rich(slide.note)}</p>}
        </div>
        <div className={`mt-10 grid gap-4 sm:grid-cols-2 lg:mt-[5vh] lg:gap-[1.6vw] ${four ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
          {slide.items.map((it) => <Card key={it.title} item={it} />)}
        </div>
        {slide.tags.length > 0 && (
          <div className="mt-8 grid gap-6 lg:mt-[4vh] lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:items-start">
            <p className={bodyCls} style={{ color: fg }}>{rich(slide.note)}</p>
            <p className={`${kickerCls} leading-[1.9] lg:text-right`} style={{ color: "rgba(13,13,13,0.6)" }}>{slide.tags.join(" · ")}</p>
          </div>
        )}
      </div>
    );
  }

  if (slide.layout === "columns") {
    return (
      <div>
        <Head slide={slide} fg={fg} />
        <div className={`mt-12 grid gap-10 lg:mt-[7vh] lg:gap-[3vw] ${slide.items.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-2"}`}>
          {slide.items.map((it) => (
            <div key={it.title} className="border-t pt-6" style={{ borderColor: line }}>
              {slide.numbered
                ? <p className="font-display text-[3.2rem] font-extrabold leading-none tracking-[-0.04em] lg:text-[max(3.6rem,4.2vw)]" style={{ color: BRAND.red }}>{it.kicker}</p>
                : <p className={kickerCls} style={{ color: BRAND.red }}>{it.kicker}</p>}
              <h2 className={`mt-4 ${itemTitleCls}`} style={{ color: fg }}>{it.title}</h2>
              <Body lines={it.body} muted={muted} />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (slide.layout === "timeline") {
    return (
      <div>
        <Head slide={slide} fg={fg} />
        <p className={`mt-12 lg:mt-[8vh] ${kickerCls}`} style={{ color: fg }}>{slide.here}</p>
        <ol className="relative mt-5 grid gap-10 lg:grid-cols-4 lg:gap-[2.4vw]">
          <span aria-hidden className="absolute left-[11px] top-3 bottom-3 w-px lg:left-3 lg:right-0 lg:top-[11px] lg:bottom-auto lg:h-px lg:w-auto" style={{ background: BRAND.ink }} />
          {slide.items.map((it, i) => (
            <li key={it.title} className="relative pl-12 lg:pl-0 lg:pt-14">
              <span aria-hidden className="absolute left-0 top-0 flex h-6 w-6 items-center justify-center rounded-full" style={i === 0 ? { background: BRAND.red, boxShadow: `0 0 0 8px ${BRAND.red}` } : {}}>
                <span className="h-3.5 w-3.5 rounded-full" style={{ background: BRAND.ink }} />
              </span>
              <p className={kickerCls} style={{ color: BRAND.red }}>{it.kicker}</p>
              <h2 className={`mt-3 ${itemTitleCls}`} style={{ color: fg }}>{it.title}</h2>
              <Body lines={it.body} muted={muted} />
            </li>
          ))}
        </ol>
      </div>
    );
  }

  return (
    <div className="flex min-h-full flex-col justify-center">
      <p className={kickerCls} style={{ color: BRAND.red }}>{slide.kicker}</p>
      <h1 className="mt-6 font-display text-[3.4rem] font-extrabold leading-[0.95] tracking-[-0.04em] lg:text-[max(4.6rem,6vw)]" style={{ color: fg }}>{slide.title}<RecDot size="0.17em" /></h1>
      <div className="mt-8 max-w-[60ch] space-y-4 lg:mt-[4vh]">
        {slide.body.map((l) => <p key={l} className={bodyCls} style={{ color: muted }}>{rich(l)}</p>)}
      </div>
      <div className="mt-10 flex flex-col items-start gap-10 sm:flex-row sm:items-center sm:justify-between lg:mt-[6vh]">
        {cta}
        <Wordmark className="text-[2rem] lg:text-[max(2rem,2.4vw)]" color={BRAND.ink} />
      </div>
    </div>
  );
}
