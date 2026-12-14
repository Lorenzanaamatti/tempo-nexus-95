import { describe, test as it, expect } from "bun:test";
import { assignProductionColors, eventDetail } from "@/lib/portal-agenda";

describe("colores de producción en la agenda del artista", () => {
  it("dos producciones en marcha nunca comparten color", () => {
    const m = assignProductionColors([
      { id: "a", status: "en_composicion", gantt_color: "p15", created_at: "2026-01-01" },
      { id: "b", status: "en_mezclas", gantt_color: "p15", created_at: "2026-02-01" },
      { id: "c", status: "contrato_firmado", gantt_color: null, created_at: "2026-03-01" },
    ]);
    expect(m.get("a")).toBe("p15");
    expect(new Set([m.get("a"), m.get("b"), m.get("c")]).size).toBe(3);
  });
  it("una producción finalizada libera su color para una nueva", () => {
    const m = assignProductionColors([
      { id: "vieja", status: "finalizada", gantt_color: "p15", created_at: "2025-01-01" },
      { id: "nueva", status: "en_composicion", gantt_color: "p15", created_at: "2026-01-01" },
    ]);
    expect(m.get("nueva")).toBe("p15");
    expect(m.get("vieja")).toBe("p15");
  });
});

describe("texto del evento", () => {
  it("quita el nombre de la producción, que va delante en negrita", () => {
    expect(eventDetail("Entrega · ProvaUri", "ProvaUri", "Entrega")).toBe("Entrega");
    expect(eventDetail("Fase · Grabación — A Wetland Opera", "A Wetland Opera", "Fase")).toBe("Grabación");
  });
  it("sin título usa el tipo de evento", () => {
    expect(eventDetail(null, "ProvaUri", "Producción")).toBe("Producción");
  });
});
