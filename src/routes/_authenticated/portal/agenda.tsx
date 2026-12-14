import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useMemo, useState } from "react";
import { KanbanSquare, CalendarDays } from "lucide-react";
import { fetchComposerProductions } from "@/lib/composer-productions";
import { supabase } from "@/integrations/supabase/client";
import { usePortalComposer } from "@/lib/use-portal-composer";
import { CalendarKanban } from "@/components/calendar-kanban";
import type { FlatCalendarEvent } from "@/components/calendar-month-grid";
import { PortalAgendaCalendar, type PortalAgendaEvent, type PortalAgendaView } from "@/components/portal/portal-agenda-calendar";
import { computeRange, stepAnchor, rangeLabel } from "@/lib/calendar-api";
import { KIND_FAMILY, EXTRA_KIND_LABELS } from "@/lib/calendar-sources";
import { AVAILABILITY_LABELS } from "@/components/availability-editor";
import { AGENDA_CATEGORY_LABEL, assignProductionColors, eventDetail, isProductionActive } from "@/lib/portal-agenda";
import { projectColorVar } from "@/lib/project-palette";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/_authenticated/portal/agenda")({
  component: Agenda,
});

type AgendaEvent = {
  id: string;
  title: string | null;
  note: string | null;
  kind: string;
  start_date: string;
  end_date: string | null;
  subject_type: string;
  subject_id: string;
  source_production_id: string | null;
  calendar_category: string | null;
};
type AgendaProduction = { id: string; title: string; status: string | null; gantt_color: string | null; created_at: string | null };

const KIND_LABELS: Record<string, string> = { ...AVAILABILITY_LABELS, ...EXTRA_KIND_LABELS, produccion_fase: "Fase", produccion: "Producción", facturacion: "Facturación", pago: "Facturado", cobro: "Cobrado" };

const FAMILY_TO_CATEGORY: Record<string, string> = {
  people: "personal",
  productions: "operativo",
  billing: "facturacion",
  opportunities: "marketing",
  contracts: "operativo",
  tasks: "operativo",
};

const PRESETS = [
  { key: "todos",        label: "Todos",         cats: ["personal","operativo","facturacion","marketing"] },
  { key: "producciones", label: "Producciones",  cats: ["operativo"] },
  { key: "facturacion",  label: "Facturación",   cats: ["facturacion"] },
  { key: "marketing",    label: "Marketing",     cats: ["marketing"] },
  { key: "personal",     label: "Personal",      cats: ["personal"] },
] as const;

const VIEWS: { k: PortalAgendaView; label: string }[] = [
  { k: "day", label: "Día" },
  { k: "week", label: "Semana" },
  { k: "month", label: "Mes" },
];

/** Fecha sin hora leída en horario local (evita que el día baile por la zona horaria). */
const localDate = (iso: string) => {
  const [y, m, d] = iso.slice(0, 10).split("-").map(Number);
  return new Date(y ?? 1970, (m ?? 1) - 1, d ?? 1);
};

function Agenda() {
  const { composerId } = usePortalComposer();
  const { data, isLoading } = useQuery({
    queryKey: ["portal-agenda", composerId],
    enabled: !!composerId,
    queryFn: async () => {
      const [{ data: person }, prods] = await Promise.all([
        supabase.from("people").select("id").eq("composer_id", composerId!).maybeSingle(),
        fetchComposerProductions<AgendaProduction>(composerId!, "id, title, status, gantt_color, created_at"),
      ]);
      const subjects: { type: string; id: string }[] = [{ type: "composer", id: composerId! }];
      if (person?.id) subjects.push({ type: "person", id: person.id });
      for (const p of prods) subjects.push({ type: "production", id: p.id });

      const results = await Promise.all(
        subjects.map((s) =>
          supabase
            .from("calendar_events")
            .select("id, title, note, kind, start_date, end_date, subject_type, subject_id, source_production_id, calendar_category")
            .eq("subject_type", s.type as any)
            .eq("subject_id", s.id)
            .eq("visible_to_composer" as any, true as any),
        ),
      );
      const seen = new Set<string>();
      const events: AgendaEvent[] = [];
      for (const r of results) {
        for (const ev of (r.data ?? []) as unknown as AgendaEvent[]) {
          if (seen.has(ev.id)) continue;
          seen.add(ev.id);
          events.push(ev);
        }
      }
      events.sort((a, b) => String(a.start_date).localeCompare(String(b.start_date)));
      return { events, productions: prods };
    },
  });

  const [tab, setTab] = useState<"calendar" | "kanban">("calendar");
  const [preset, setPreset] = useState<(typeof PRESETS)[number]["key"]>("todos");
  const [productionId, setProductionId] = useState<string>("all");
  const [anchor, setAnchor] = useState<Date>(() => new Date());
  const [view, setView] = useState<PortalAgendaView>("month");

  const productions = useMemo(
    () => [...(data?.productions ?? [])].sort((a, b) => a.title.localeCompare(b.title, "es")),
    [data],
  );
  const colors = useMemo(() => assignProductionColors(productions), [productions]);
  const activeProds = productions.filter((p) => isProductionActive(p.status));
  const otherProds = productions.filter((p) => !isProductionActive(p.status));

  const events: PortalAgendaEvent[] = useMemo(() => {
    const byId = new Map(productions.map((p) => [p.id, p]));
    const cats = PRESETS.find((p) => p.key === preset)!.cats as readonly string[];
    return (data?.events ?? []).flatMap((e) => {
      const prodId = e.subject_type === "production" ? e.subject_id : e.source_production_id;
      const prod = prodId ? byId.get(prodId) : undefined;
      const category = e.calendar_category && AGENDA_CATEGORY_LABEL[e.calendar_category]
        ? e.calendar_category
        : FAMILY_TO_CATEGORY[KIND_FAMILY[e.kind] ?? "tasks"] ?? "operativo";
      if (!cats.includes(category)) return [];
      if (productionId !== "all" && prod?.id !== productionId) return [];
      const kindLabel = KIND_LABELS[e.kind] ?? e.kind;
      const detail = eventDetail(e.title, prod?.title, kindLabel);
      return [{
        id: e.id,
        start: localDate(e.start_date),
        end: localDate(e.end_date ?? e.start_date),
        primary: prod?.title ?? detail,
        detail: prod ? detail : kindLabel,
        categoryLabel: AGENDA_CATEGORY_LABEL[category] ?? category,
        color: prod ? projectColorVar(colors.get(prod.id)) : null,
        note: e.note,
        category,
        kind: e.kind,
      }];
    });
  }, [data, productions, colors, preset, productionId]);

  const kanbanEvents: FlatCalendarEvent[] = useMemo(
    () => events.map((e) => {
      const x = e as PortalAgendaEvent & { category: string; kind: string };
      return {
        id: x.id, start: x.start, end: x.end, kind: x.kind, title: x.detail, note: x.note ?? null,
        category: x.category, subjectLabel: x.primary, subjectGroup: x.categoryLabel, color: x.color,
      };
    }),
    [events],
  );

  const range = useMemo(() => computeRange(view, anchor), [view, anchor]);

  return (
    <div className="space-y-6">
      <header>
        <h2 className="font-display text-3xl">Agenda y reuniones</h2>
        <p className="mt-2 text-sm text-muted-foreground">Tus próximos compromisos y citas.</p>
      </header>
      <div className="rounded-sm border border-dashed border-border p-4 text-sm text-muted-foreground">
        <p className="font-display text-base text-foreground">Solicitud de reuniones vía Calendly · próximamente</p>
        <p className="mt-1">
          La reserva de reuniones con tu agente se vinculará a <strong>Calendly</strong> en una próxima actualización.
        </p>
      </div>

      <div className="space-y-3 border-b border-border pb-3">
        <div className="flex flex-wrap items-center gap-2">
          {[
            { k: "calendar" as const, label: "Calendario", icon: CalendarDays },
            { k: "kanban" as const, label: "Kanban", icon: KanbanSquare },
          ].map(({ k, label, icon: Icon }) => (
            <button
              key={k}
              onClick={() => setTab(k)}
              aria-pressed={tab === k}
              className={`inline-flex items-center gap-2 rounded-sm border px-3 py-1.5 text-sm transition-colors ${
                tab === k
                  ? "border-foreground bg-foreground text-background"
                  : "border-border text-muted-foreground hover:text-foreground"
              }`}
            >
              <Icon className="h-4 w-4" />
              {label}
            </button>
          ))}
          {tab === "calendar" && (
            <div className="flex flex-wrap items-center gap-2 sm:ml-auto">
              <div className="flex items-center gap-1" role="group" aria-label="Periodo del calendario">
                {VIEWS.map((v) => (
                  <Button key={v.k} size="sm" variant={view === v.k ? "default" : "outline"} aria-pressed={view === v.k} onClick={() => setView(v.k)}>
                    {v.label}
                  </Button>
                ))}
              </div>
              <div className="flex items-center gap-1">
                <Button variant="outline" size="sm" aria-label="Periodo anterior" onClick={() => setAnchor(stepAnchor(view, anchor, -1))}>‹</Button>
                <span className="smallcaps min-w-[120px] text-center text-xs text-muted-foreground">
                  {rangeLabel(view, range.start, range.end)}
                </span>
                <Button variant="outline" size="sm" aria-label="Periodo siguiente" onClick={() => setAnchor(stepAnchor(view, anchor, 1))}>›</Button>
                <Button variant="outline" size="sm" onClick={() => setAnchor(new Date())}>Hoy</Button>
              </div>
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          <div className="flex flex-wrap items-center gap-1.5">
            {PRESETS.map((p) => (
              <button
                key={p.key}
                onClick={() => setPreset(p.key)}
                aria-pressed={preset === p.key}
                className={`rounded-full px-3 py-1 text-xs transition ${
                  preset === p.key
                    ? "bg-gradient-to-r from-[#e85d3a] to-[#c44569] text-white"
                    : "bg-white/60 text-foreground/70 ring-1 ring-black/5 hover:bg-white"
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
          <label className="flex min-w-0 items-center gap-2 text-xs text-muted-foreground">
            <span className="shrink-0">Producción</span>
            <select
              value={productionId}
              onChange={(e) => setProductionId(e.target.value)}
              className="min-w-0 max-w-[16rem] rounded-sm border border-border bg-background px-2 py-1 text-xs text-foreground"
            >
              <option value="all">Todas</option>
              {activeProds.length > 0 && (
                <optgroup label="En marcha">
                  {activeProds.map((p) => <option key={p.id} value={p.id}>{p.title}</option>)}
                </optgroup>
              )}
              {otherProds.length > 0 && (
                <optgroup label="Otras">
                  {otherProds.map((p) => <option key={p.id} value={p.id}>{p.title}</option>)}
                </optgroup>
              )}
            </select>
          </label>
        </div>

        {activeProds.length > 0 && (
          <ul className="flex flex-wrap gap-x-4 gap-y-1 text-xs" aria-label="Color de cada producción">
            {activeProds.map((p) => (
              <li key={p.id} className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: projectColorVar(colors.get(p.id)) }} aria-hidden />
                {p.title}
              </li>
            ))}
          </ul>
        )}
      </div>

      {isLoading ? (
        <p className="text-sm text-muted-foreground">Cargando…</p>
      ) : tab === "calendar" ? (
        <PortalAgendaCalendar view={view} anchor={anchor} events={events} />
      ) : (
        <CalendarKanban events={kanbanEvents} columnLabels={{ operativo: "Producciones" }} />
      )}
    </div>
  );
}
