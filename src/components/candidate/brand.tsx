export const BRAND = { ink: "#0D0D0D", paper: "#F7F6F2", red: "#FF2D16" };

/** Punto REC: siempre círculo perfecto, rojo flúor. */
export function RecDot({ size = "0.2em" }: { size?: string }) {
  return (
    <span aria-hidden className="inline-block shrink-0 rounded-full align-baseline"
      style={{ width: size, height: size, background: BRAND.red, marginLeft: "0.04em" }} />
  );
}

/** Logotipo en texto vivo según el manual: «int» en 800, resto en 400, una sola línea, punto rojo final. */
export function Wordmark({ className = "", color }: { className?: string; color?: string }) {
  return (
    <span className={`inline-flex items-baseline whitespace-nowrap font-display leading-none tracking-[-0.035em] ${className}`}
      style={{ color }} aria-label="interesante compañía.">
      <span className="font-extrabold">int</span>
      <span className="font-normal">eresante compañía</span>
      <RecDot />
    </span>
  );
}

export function Unavailable() {
  return (
    <main className="flex min-h-dvh flex-col justify-between p-8 sm:p-14" style={{ background: BRAND.ink, color: BRAND.paper }}>
      <Wordmark className="text-[9vw] sm:text-5xl" />
      <p className="font-display text-2xl sm:text-4xl">Este enlace ya no está disponible.</p>
      <span />
    </main>
  );
}
