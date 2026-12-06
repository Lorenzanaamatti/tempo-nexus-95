import { describe, test as it, expect } from "bun:test";
import { answerTimes, nextSubmissions } from "@/lib/candidate-questionnaire-times";

describe("answerTimes", () => {
  it("mantiene la hora de una respuesta que no ha cambiado", () => {
    const at = answerTimes({ nombre: "Aida" }, { nombre: "2026-12-01T10:00:00.000Z" }, { nombre: "Aida" }, "2026-12-06T21:00:00.000Z");
    expect(at.nombre).toBe("2026-12-01T10:00:00.000Z");
  });
  it("marca con la hora actual una respuesta nueva o corregida", () => {
    const now = "2026-12-06T21:00:00.000Z";
    const at = answerTimes({ nombre: "Aida" }, { nombre: "2026-12-01T10:00:00.000Z" }, { nombre: "Aida Ten", email: "a@a.com" }, now);
    expect(at).toEqual({ nombre: now, email: now });
  });
  it("deja fuera una respuesta borrada", () => {
    const at = answerTimes({ nombre: "Aida" }, { nombre: "2026-12-01T10:00:00.000Z" }, {}, "2026-12-06T21:00:00.000Z");
    expect(at).toEqual({});
  });
});

describe("nextSubmissions", () => {
  it("añade el envío nuevo al final", () => {
    const subs = nextSubmissions([{ at: "1" }], { at: "2" });
    expect(subs.map((s) => s.at)).toEqual(["1", "2"]);
  });
  it("conserva solo los últimos envíos", () => {
    const history = Array.from({ length: 20 }, (_, i) => ({ at: String(i) }));
    const subs = nextSubmissions(history, { at: "20" }, 20);
    expect(subs).toHaveLength(20);
    expect(subs[0].at).toBe("1");
    expect(subs[19].at).toBe("20");
  });
});
