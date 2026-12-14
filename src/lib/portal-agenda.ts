import { PROJECT_PALETTE, fallbackProjectColor } from "@/lib/project-palette";
import type { ProductionStatus } from "@/lib/production-constants";

/** Estados en los que una producción sigue en marcha (portal del artista). */
export const ACTIVE_PRODUCTION_STATUSES = new Set<string>([
  "compositor_confirmado", "presupuesto_enviado", "presupuesto_confirmado",
  "contrato_enviado", "contrato_negociacion", "contrato_firmado",
  "visuales_entregados", "en_composicion", "en_produccion", "en_mezclas",
  "entrega_parcial", "entrega_total", "entregables_completados",
] satisfies ProductionStatus[]);

export const isProductionActive = (status: string | null | undefined) => !!status && ACTIVE_PRODUCTION_STATUSES.has(status);

type ColorInput = { id: string; status?: string | null; gantt_color?: string | null; created_at?: string | null };

/**
 * Color de cada producción en la agenda del artista. Dos producciones en marcha nunca comparten color:
 * la más antigua conserva el suyo y la otra recibe el libre más distinto de los que ya se usan. Una producción finalizada libera
 * su color, que puede usar una nueva.
 */
export function assignProductionColors(productions: ColorInput[]): Map<string, string> {
  const out = new Map<string, string>();
  const valid = (k: string | null | undefined): k is string => !!k && PROJECT_PALETTE.includes(k);
  const byAge = [...productions].sort(
    (a, b) => String(a.created_at ?? "").localeCompare(String(b.created_at ?? "")) || a.id.localeCompare(b.id),
  );
  // Cercanía de tono: la paleta está ordenada por matiz, así que dos claves vecinas se confunden a simple vista.
  const idx = (k: string) => PROJECT_PALETTE.indexOf(k);
  const gap = (k: string, taken: Set<string>) => Math.min(...[...taken].map((t) => Math.abs(idx(t) - idx(k))), PROJECT_PALETTE.length);
  const taken = new Set<string>();
  const pending: ColorInput[] = [];
  for (const p of byAge) {
    if (!isProductionActive(p.status)) {
      out.set(p.id, valid(p.gantt_color) ? p.gantt_color : fallbackProjectColor(p.id));
    } else if (valid(p.gantt_color) && gap(p.gantt_color, taken) >= 2) {
      taken.add(p.gantt_color);
      out.set(p.id, p.gantt_color);
    } else pending.push(p);
  }
  for (const p of pending) {
    // El color libre más alejado de los que ya están en uso.
    const free = PROJECT_PALETTE.filter((k) => !taken.has(k)).sort((x, y) => gap(y, taken) - gap(x, taken) || idx(x) - idx(y))[0] ?? fallbackProjectColor(p.id);
    taken.add(free);
    out.set(p.id, free);
  }
  return out;
}

/** Texto central de un evento («Entrega»), sin el nombre de la producción que ya va delante en negrita. */
export function eventDetail(title: string | null | undefined, productionTitle: string | null | undefined, kindLabel: string): string {
  let t = (title ?? "").trim();
  const prod = (productionTitle ?? "").trim();
  if (prod && t.toLowerCase().endsWith(prod.toLowerCase())) t = t.slice(0, t.length - prod.length).replace(/[\s·—–-]+$/u, "");
  t = t.replace(/^Fase\s*·\s*/u, "").trim();
  return t || kindLabel;
}

export const AGENDA_CATEGORY_LABEL: Record<string, string> = {
  operativo: "Producción",
  facturacion: "Facturación",
  marketing: "Marketing",
  personal: "Personal",
};
