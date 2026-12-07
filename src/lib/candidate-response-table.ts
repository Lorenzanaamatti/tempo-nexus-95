import type { Database } from "@/integrations/supabase/types";
import { QUESTIONNAIRE } from "@/components/candidate/questionnaire";

export type CandidateResponse = Database["public"]["Tables"]["candidate_presentations"]["Row"];
export const RESPONSE_FIELDS = QUESTIONNAIRE.flatMap((section) => section.fields);
export const RESPONSE_STATUS: Record<string, string> = { sin_empezar: "Sin empezar", empezado: "Empezado", terminado: "Terminado" };
export function responseAnswers(row: CandidateResponse): Record<string, string> {
  const value = row.questionnaire_answers;
  if (!value || typeof value !== "object" || Array.isArray(value)) return {};
  return Object.fromEntries(Object.entries(value).filter((entry): entry is [string, string] => typeof entry[1] === "string"));
}
export function lastAnswerAt(row: CandidateResponse) {
  const value = row.questionnaire_answers_at;
  if (!value || typeof value !== "object" || Array.isArray(value)) return null;
  return Object.values(value).filter((v): v is string => typeof v === "string").sort().at(-1) ?? null;
}
export function responseDate(iso: string | null) {
  return iso ? new Date(iso).toLocaleString("es-ES", { day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit", second: "2-digit" }) : "";
}
export const RESPONSE_COLUMNS = [
  { key: "name", label: "Candidato", get: (r: CandidateResponse) => r.name },
  { key: "email", label: "Email del candidato", get: (r: CandidateResponse) => r.email ?? "" },
  { key: "status", label: "Estado", get: (r: CandidateResponse) => RESPONSE_STATUS[r.questionnaire_status] ?? r.questionnaire_status },
  { key: "sent", label: "Fecha y hora de envío", get: (r: CandidateResponse) => responseDate(r.questionnaire_submitted_at) },
  { key: "changed", label: "Última respuesta o corrección", get: (r: CandidateResponse) => responseDate(lastAnswerAt(r)) },
  ...RESPONSE_FIELDS.map((f) => ({ key: f.id, label: f.label, get: (r: CandidateResponse) => responseAnswers(r)[f.id] ?? "" })),
];
export const RESPONSE_EXPORT_COLUMNS = [
  ...RESPONSE_COLUMNS,
  ...RESPONSE_FIELDS.map((f) => ({ key: `${f.id}_at`, label: `Fecha y hora · ${f.label}`, get: (r: CandidateResponse) => {
    const dates = r.questionnaire_answers_at;
    const at = dates && typeof dates === "object" && !Array.isArray(dates) ? dates[f.id] : null;
    return responseDate(typeof at === "string" ? at : null);
  } })),
];

/** Excel vertical: cada fila es un dato o pregunta y cada candidato ocupa una columna. */
export function candidateResponseExportMatrix(rows: CandidateResponse[]): string[][] {
  return [
    ["Pregunta / dato", ...rows.map((row) => row.name)],
    ...RESPONSE_EXPORT_COLUMNS.map((column) => [column.label, ...rows.map((row) => column.get(row))]),
  ];
}