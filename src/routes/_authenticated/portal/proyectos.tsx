import { createFileRoute } from "@tanstack/react-router";
import { Clapperboard } from "lucide-react";
import { EmptyState } from "@/components/list-states";
import { useQuery } from "@tanstack/react-query";
import { fetchComposerProductions } from "@/lib/composer-productions";
import { usePortalComposer } from "@/lib/use-portal-composer";
import { formatEUR } from "@/lib/money";
import { formatDateEs } from "@/lib/dates";
import { ProductionFinance } from "@/components/production-detail/production-finance";
import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { IC_FEE_SELECT, currentColumn, feeConfigFromProduction } from "@/lib/production-finance";
import { isProductionActive } from "@/lib/portal-agenda";

export const Route = createFileRoute("/_authenticated/portal/proyectos")({
  component: Proyectos,
});

function Proyectos() {
  const { composerId } = usePortalComposer();
  const { data, isLoading } = useQuery({
    queryKey: ["portal-proyectos", composerId],
    enabled: !!composerId,
    queryFn: async () => {
      const PROD_SELECT = "id, title, kind, status, year, director, production_company, platform, partner, notes, fee_amount, delivery_date, premiere_date, nomination_date, award_date, updated_at, " + IC_FEE_SELECT;
      const map = new Map<string, any>();
      (await fetchComposerProductions<any>(composerId!, PROD_SELECT)).forEach((p) => map.set(p.id, p));
      const ids = Array.from(map.keys());
      const { data: lines } = ids.length
        ? await supabase.from("production_finance_lines").select("production_id, kind, amount_initial, amount_final, paid_by_agency").in("production_id", ids)
        : { data: [] as any[] };
      // Mismos importes que «Seguimiento económico»: un único cálculo para toda la app.
      const prods = Array.from(map.values())
        .map((p) => ({ ...p, finance: currentColumn(((lines ?? []) as any[]).filter((l) => l.production_id === p.id), feeConfigFromProduction(p)) }))
        .sort((a, b) => new Date(b.updated_at ?? 0).getTime() - new Date(a.updated_at ?? 0).getTime());
      return { productions: prods };
    },
  });

  const productions = data?.productions ?? [];

  const activas = productions.filter((p: any) => isProductionActive(p.status));
  const otras = productions.filter((p: any) => !isProductionActive(p.status));

  return (
    <div className="space-y-6">
      <header>
        <h2 className="font-display text-3xl">Proyectos</h2>
        <p className="mt-2 text-sm text-muted-foreground">Tus producciones, en marcha y finalizadas, con su seguimiento económico.</p>
      </header>
      {isLoading ? (
        <p className="text-sm text-muted-foreground">Cargando…</p>
      ) : (
        <>
          <Section title="En marcha" items={activas} />
          <Section title="Otras producciones" items={otras} muted />
          {!productions.length && (
            <EmptyState icon={Clapperboard} title="Sin producciones asignadas" description="Cuando el equipo de Interesante Compañía te asigne una producción, aparecerá aquí con sus fases y entregas." />
          )}
        </>
      )}
    </div>
  );
}

function Section({ title, items, muted }: { title: string; items: any[]; muted?: boolean }) {
  if (!items.length) return null;
  return (
    <section className="space-y-3">
      <h3 className={`font-display text-xl ${muted ? "text-muted-foreground" : ""}`}>{title}</h3>
      <ul className="space-y-3">
        {items.map((p) => <ProjectCard key={p.id} p={p} />)}
      </ul>
    </section>
  );
}

function ProjectCard({ p }: { p: any }) {
  const [open, setOpen] = useState(false);
  const f = p.finance as { ingresos: number; resultado: number; fee: number };
  const panelId = `seguimiento-${p.id}`;
  return (
    <li className="min-w-0 rounded-sm border border-border p-4">
      <p className="font-display text-lg font-bold">{p.title}</p>
      <p className="text-sm text-muted-foreground">{p.production_company || p.partner || "Productora sin indicar"}</p>
      <p className="text-sm text-muted-foreground">{p.director || "Director sin indicar"}</p>
      <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
        <Info label="Entrega" value={formatDateEs(p.delivery_date)} />
        <Info label="Facturación" value={formatEUR(f.ingresos || Number(p.fee_amount ?? 0))} />
        <Info label="Resultado Composer" value={formatEUR(f.resultado)} />
        <Info label="Fee Agencia" value={formatEUR(f.fee)} />
      </div>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls={panelId}
        className="mt-3 inline-flex min-h-10 items-center gap-1.5 rounded-sm border border-border px-3 py-1.5 text-sm hover:bg-muted/40"
      >
        <ChevronDown className={`h-4 w-4 transition-transform ${open ? "rotate-180" : ""}`} aria-hidden />
        {open ? "Ocultar seguimiento económico" : "Ver seguimiento económico"}
      </button>
      {open && (
        <div id={panelId} className="mt-4 min-w-0 space-y-3">
          <ProductionFinance productionId={p.id} readOnly artistInvoices />
          {p.notes && (
            <div className="rounded-sm border border-border bg-card/40 p-3">
              <p className="smallcaps text-xs text-muted-foreground">Notas de la agencia</p>
              <p className="mt-1 whitespace-pre-wrap text-sm">{p.notes}</p>
            </div>
          )}
        </div>
      )}
    </li>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-sm border border-border bg-card/30 px-2 py-1.5">
      <p className="smallcaps text-[10px] text-muted-foreground">{label}</p>
      <p className="text-sm tabular-nums">{value || "—"}</p>
    </div>
  );
}
