import logo from "@/assets/logo-positivo.png.asset.json";

export const BRAND = { ink: "#0D0D0D", paper: "#F7F6F2", red: "#FF2D16" };

export function BrandLogo({ className = "" }: { className?: string }) {
  return <img src={logo.url} alt="interesante compañía." className={`h-auto w-[180px] sm:w-[220px] ${className}`} width={1466} height={262} />;
}

export function Unavailable() {
  return (
    <main className="flex min-h-dvh items-center justify-center px-8" style={{ background: BRAND.paper, color: BRAND.ink }}>
      <p className="font-display text-xl">Este enlace ya no está disponible.</p>
    </main>
  );
}
