import { useMemo } from "react";
import { addDays, eachDayOfInterval, endOfMonth, endOfWeek, format, isSameDay, isSameMonth, startOfMonth, startOfWeek } from "date-fns";
import { es } from "date-fns/locale";

export type PortalAgendaEvent = {
  id: string;
  start: Date;
  end: Date;
  /** Producción (o título del evento si no pertenece a ninguna): va en negrita. */
  primary: string;
  detail: string;
  categoryLabel: string;
  /** Color CSS de la producción; null si el evento no es de una producción. */
  color: string | null;
  note?: string | null;
};

export type PortalAgendaView = "day" | "week" | "month";

const dayStart = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
const onDay = (e: PortalAgendaEvent, day: Date) => day >= dayStart(e.start) && day <= dayStart(e.end);

function Chip({ e, wrap }: { e: PortalAgendaEvent; wrap?: boolean }) {
  const color = e.color ?? "var(--muted-foreground)";
  return (
    <div
      title={`${e.primary} · ${e.detail} · ${e.categoryLabel}\n${e.start.toLocaleDateString("es-ES")} → ${e.end.toLocaleDateString("es-ES")}${e.note ? "\n" + e.note : ""}`}
      className={`rounded-sm border border-l-[3px] border-border px-1.5 py-0.5 leading-tight text-foreground ${wrap ? "text-xs" : "line-clamp-2 break-words text-[11px]"}`}
      style={{ borderLeftColor: color, background: `color-mix(in srgb, ${color} 12%, transparent)` }}
    >
      <span className="font-bold">{e.primary}</span>
      {e.detail && e.detail !== e.primary && <span> · {e.detail}</span>}
      <span className="text-muted-foreground"> · {e.categoryLabel}</span>
    </div>
  );
}

export function PortalAgendaCalendar({ view, anchor, events }: { view: PortalAgendaView; anchor: Date; events: PortalAgendaEvent[] }) {
  const days = useMemo(() => {
    if (view === "day") return [dayStart(anchor)];
    if (view === "week") {
      const s = startOfWeek(anchor, { locale: es });
      return eachDayOfInterval({ start: s, end: addDays(s, 6) });
    }
    return eachDayOfInterval({
      start: startOfWeek(startOfMonth(anchor), { locale: es }),
      end: endOfWeek(endOfMonth(anchor), { locale: es }),
    });
  }, [view, anchor]);
  const today = new Date();

  if (view === "day") {
    const list = events.filter((e) => onDay(e, days[0]!));
    return (
      <div className="rounded-sm border border-border bg-card p-3">
        <p className="mb-2 text-sm font-medium capitalize">{format(days[0]!, "EEEE d 'de' MMMM", { locale: es })}</p>
        {list.length ? (
          <ul className="space-y-1.5">{list.map((e) => <li key={e.id}><Chip e={e} wrap /></li>)}</ul>
        ) : (
          <p className="text-sm text-muted-foreground">No hay nada este día.</p>
        )}
      </div>
    );
  }

  if (view === "week") {
    return (
      <div className="grid grid-cols-1 overflow-hidden rounded-sm border border-border bg-card md:grid-cols-7">
        {days.map((day) => {
          const list = events.filter((e) => onDay(e, day));
          const isToday = isSameDay(day, today);
          return (
            <div key={day.toISOString()} className="min-w-0 border-b border-border/60 p-2 last:border-b-0 md:min-h-[320px] md:border-b-0 md:border-r md:last:border-r-0">
              <p className={`mb-2 text-xs capitalize ${isToday ? "font-bold text-foreground" : "text-muted-foreground"}`}>
                {format(day, "EEE d", { locale: es })}
              </p>
              <div className="flex flex-col gap-1">
                {list.map((e) => <Chip key={e.id} e={e} wrap />)}
                {!list.length && <span className="text-[11px] text-muted-foreground md:hidden">—</span>}
              </div>
            </div>
          );
        })}
      </div>
    );
  }

  const monthStart = startOfMonth(anchor);
  return (
    <div className="max-h-[75vh] overflow-auto rounded-sm border border-border bg-card">
      <div className="min-w-[720px]">
        <div className="sticky top-0 z-10 grid grid-cols-7 border-b border-border bg-muted">
          {days.slice(0, 7).map((d) => (
            <div key={d.toISOString()} className="smallcaps border-r border-border/60 px-2 py-1.5 text-[10px] text-muted-foreground last:border-r-0">
              {format(d, "EEE", { locale: es })}
            </div>
          ))}
        </div>
        <div className="grid grid-cols-7 auto-rows-[minmax(120px,1fr)]">
          {days.map((day) => {
            const list = events.filter((e) => onDay(e, day));
            const isToday = isSameDay(day, today);
            return (
              <div key={day.toISOString()} className={`flex min-w-0 flex-col gap-1 border-b border-r border-border/60 p-1.5 ${isSameMonth(day, monthStart) ? "bg-card" : "bg-muted/20 text-muted-foreground"}`}>
                <div className="flex items-center justify-between">
                  <span className={`text-[11px] font-medium ${isToday ? "inline-flex h-5 w-5 items-center justify-center rounded-full bg-foreground text-background" : ""}`}>
                    {format(day, "d")}
                  </span>
                  {list.length > 4 && <span className="text-[9px] text-muted-foreground">+{list.length - 4}</span>}
                </div>
                <div className="flex min-w-0 flex-col gap-0.5">
                  {list.slice(0, 4).map((e) => <Chip key={e.id} e={e} />)}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
