import { expect, test } from "bun:test";
import { RESPONSE_COLUMNS, RESPONSE_EXPORT_COLUMNS, candidateResponseExportMatrix, lastAnswerAt, type CandidateResponse } from "@/lib/candidate-response-table";

const candidate: CandidateResponse = {
  id: "candidate-1", name: "Candidata de prueba", email: "test@example.com", active: true, roster_prospect_id: null,
  created_at: "2026-12-06T10:00:00Z", updated_at: "2026-12-06T12:00:00Z", created_by: null,
  first_access_at: null, last_access_at: null, max_slide: 7, notes: null, token: "test-token", total_seconds: 0, visit_count: 0,
  questionnaire_status: "terminado", questionnaire_submitted_at: "2026-12-06T12:00:00Z",
  questionnaire_answers: { nombre: "Ana", proyectos: "Película A\nSerie B", mensaje: "Gracias", unknown: "No exportar" },
  questionnaire_answers_at: { nombre: "2026-12-06T10:00:00Z", mensaje: "2026-12-06T11:00:00Z" }, questionnaire_submissions: [],
};
test("exporta cada respuesta en su columna sin mezclar identidad ni perder saltos de línea", () => {
  expect(RESPONSE_COLUMNS.find((c) => c.key === "name")?.get(candidate)).toBe("Candidata de prueba");
  expect(RESPONSE_COLUMNS.find((c) => c.key === "nombre")?.get(candidate)).toBe("Ana");
  expect(RESPONSE_COLUMNS.find((c) => c.key === "proyectos")?.get(candidate)).toBe("Película A\nSerie B");
  expect(RESPONSE_COLUMNS.find((c) => c.key === "mensaje")?.get(candidate)).toBe("Gracias");
  expect(RESPONSE_COLUMNS.some((c) => c.key === "unknown")).toBe(false);
});
test("conserva fechas individuales y no inventa fechas de respuestas antiguas", () => {
  expect(lastAnswerAt(candidate)).toBe("2026-12-06T11:00:00Z");
  expect(RESPONSE_EXPORT_COLUMNS.find((c) => c.key === "nombre_at")?.get(candidate)).toContain("06/12/2026");
  expect(RESPONSE_EXPORT_COLUMNS.find((c) => c.key === "proyectos_at")?.get(candidate)).toBe("");
});test("conserva respuestas de preguntas anteriores como columna «(anterior)»", () => {
  const old = { ...candidate, questionnaire_answers: { enlaces: "https://ejemplo.com" } };
  const col = RESPONSE_COLUMNS.find((c) => c.key === "enlaces");
  expect(col?.label).toContain("(anterior)");
  expect(col?.get(old)).toBe("https://ejemplo.com");
});
test("el Excel tiene una fila por pregunta y una columna por candidato", () => {
  const second = { ...candidate, id: "candidate-2", name: "Segundo candidato", questionnaire_answers: { nombre: "Marc" } };
  const matrix = candidateResponseExportMatrix([candidate, second]);
  expect(matrix[0]).toEqual(["Pregunta / dato", "Candidata de prueba", "Segundo candidato"]);
  expect(matrix).toHaveLength(RESPONSE_EXPORT_COLUMNS.length + 1);
  expect(matrix.every((row) => row.length === 3)).toBe(true);
  const nameLabel = RESPONSE_COLUMNS.find((column) => column.key === "nombre")!.label;
  expect(matrix.find((row) => row[0] === nameLabel)?.slice(1)).toEqual(["Ana", "Marc"]);
});
