import { describe, it, expect } from "bun:test";
import { applyQuestionnaireSave, type CandidateSaveClient } from "@/lib/candidate-presentation.functions";

type Write = { values: Record<string, unknown>; filters: string[] };

function fakeDb(writes: Write[]) {
  const client = {
    from: () => ({
      update: (values: Record<string, unknown>) => {
        const write: Write = { values, filters: [] };
        writes.push(write);
        const chain: { neq: (column: string, value: unknown) => typeof chain } & PromiseLike<{ error: unknown }> =
          Object.assign(Promise.resolve({ error: null }), {
            neq: (column: string, value: unknown) => {
              write.filters.push(`${column} neq ${String(value)}`);
              return chain;
            },
          });
        return {
          eq: (column: string, value: unknown) => {
            write.filters.push(`${column} eq ${String(value)}`);
            return chain;
          },
        };
      },
    }),
  };
  return client as unknown as CandidateSaveClient;
}

const row = { id: "aabbccdd-0000-4000-8000-000000000001" };
const base = {
  clean: { nombre: "Aida Ten" },
  answersAt: { nombre: "2026-12-07T13:00:00.000Z" },
  now: "2026-12-07T13:22:59.000Z",
  submissions: [{ at: "2026-12-07T13:22:59.000Z", answers: { nombre: "Aida Ten" } }],
};

describe("applyQuestionnaireSave", () => {
  it("guarda las respuestas sin escribir el estado en la misma escritura", async () => {
    const writes: Write[] = [];
    await applyQuestionnaireSave(fakeDb(writes), row, { ...base, submit: false });
    expect(writes).toHaveLength(2);
    expect(writes[0]?.values.questionnaire_answers).toEqual({ nombre: "Aida Ten" });
    expect(writes[0]?.values.questionnaire_status).toBeUndefined();
  });

  it("el envío marca terminado y guarda la copia del envío", async () => {
    const writes: Write[] = [];
    await applyQuestionnaireSave(fakeDb(writes), row, { ...base, submit: true });
    const status = writes[1]?.values;
    expect(status?.questionnaire_status).toBe("terminado");
    expect(status?.questionnaire_submitted_at).toBe("2026-12-07T13:22:59.000Z");
    expect(status?.questionnaire_submissions).toEqual(base.submissions);
    expect(writes[1]?.filters).toEqual(["id eq aabbccdd-0000-4000-8000-000000000001"]);
  });

  it("un autoguardado posterior no devuelve la ficha a empezado", async () => {
    const writes: Write[] = [];
    const db = fakeDb(writes);
    await applyQuestionnaireSave(db, row, { ...base, submit: true });
    await applyQuestionnaireSave(db, row, { ...base, submit: false });
    const last = writes[writes.length - 1];
    expect(last?.values.questionnaire_status).toBe("empezado");
    expect(last?.filters).toContain("questionnaire_status neq terminado");
  });
});
