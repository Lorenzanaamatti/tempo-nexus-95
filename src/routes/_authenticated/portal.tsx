import { createFileRoute, Link, Outlet, useRouterState } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { usePortalComposer } from "@/lib/use-portal-composer";
import { useAuth } from "@/lib/auth-context";
import { BrandLogo } from "@/components/brand-logo";
import {
  Home,
  User,
  LineChart,
  FolderKanban,
  Inbox,
  Receipt,
  FileSignature,
  CalendarDays,
  LogOut,
  Newspaper,
  Target,
} from "lucide-react";

export const Route = createFileRoute("/_authenticated/portal")({
  component: PortalLayout,
});

const NAV: { to: string; label: string; icon: typeof Home; exact?: boolean }[] = [
  { to: "/portal", label: "Inicio", icon: Home, exact: true },
  { to: "/portal/actividad", label: "Lo que hacemos por ti", icon: Inbox },
  { to: "/portal/carrera", label: "Mi carrera", icon: User },
  { to: "/portal/plan", label: "Mi plan", icon: Target },
  { to: "/portal/kpis", label: "KPIs", icon: LineChart },
  { to: "/portal/proyectos", label: "Proyectos", icon: FolderKanban },
  { to: "/portal/propuestas", label: "Propuestas", icon: Inbox },
  { to: "/portal/facturacion", label: "Facturación", icon: Receipt },
  { to: "/portal/contratos", label: "Contratos", icon: FileSignature },
  { to: "/portal/agenda", label: "Agenda", icon: CalendarDays },
  { to: "/portal/prensa", label: "Prensa", icon: Newspaper },
] as const;

function PortalLayout() {
  const { composerId } = usePortalComposer();
  const { user, signOut } = useAuth();
  const pathname = useRouterState({ select: (r) => r.location.pathname });

  const { data: composer } = useQuery({
    queryKey: ["portal-shell-composer", composerId],
    enabled: !!composerId,
    queryFn: async () => {
      const { data } = await supabase
        .from("composers")
        .select("full_name, artistic_name")
        .eq("id", composerId!)
        .maybeSingle();
      return data;
    },
  });

  const name = composer?.artistic_name || composer?.full_name || "Bienvenido/a";

  return (
    <div className="portal-shell min-h-screen">
      {/* Top bar */}
      <header className="sticky top-0 z-20 border-b border-[color:var(--portal-border)] bg-[color:var(--portal-bg)]/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl items-center gap-2 px-4 py-3 sm:gap-4 sm:px-6 sm:py-4">
          <Link to="/portal" className="flex min-w-0 items-center gap-2 sm:gap-4">
            <BrandLogo className="h-8 w-auto shrink-0 object-contain sm:h-10" />
            <div className="min-w-0 border-l border-[color:var(--portal-border)] pl-2 leading-tight sm:pl-4">
              <p className="smallcaps truncate text-[9px] text-[color:var(--portal-muted)] sm:text-[10px]">Portal del representado</p>
              <p className="truncate font-display text-sm text-[color:var(--portal-fg)] sm:text-base">{name}</p>
            </div>
          </Link>
          <div className="ml-auto flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => signOut()}
              aria-label="Salir"
              className="inline-flex h-10 w-10 items-center justify-center border border-[color:var(--portal-border)] text-[color:var(--portal-muted)] transition hover:border-[color:var(--portal-border-strong)] hover:text-[color:var(--portal-fg)]"
            >
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        </div>
        {/* Sub-nav */}
        <nav className="mx-auto max-w-6xl overflow-x-auto px-4 pb-3 sm:px-6">
          <ul className="flex gap-5 whitespace-nowrap">
            {NAV.map((item) => {
              const active = item.exact ? pathname === item.to : pathname.startsWith(item.to);
              return (
                <li key={item.to}>
                  <Link
                    to={item.to as never}
                    className={
                      "relative inline-flex items-center gap-1.5 py-1.5 text-xs font-medium transition " +
                      (active
                        ? "text-[color:var(--portal-fg)] after:absolute after:-bottom-0.5 after:left-0 after:right-0 after:h-px after:bg-[color:var(--accent-coral)]"
                        : "text-[color:var(--portal-muted)] hover:text-[color:var(--portal-fg)]")
                    }
                  >
                    <item.icon className="h-3.5 w-3.5" />
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </header>
      <main className="mx-auto w-full min-w-0 max-w-[1700px] px-4 py-6 text-[color:var(--portal-fg)] sm:px-6 sm:py-10">
        <Outlet />
      </main>
    </div>
  );
}