// Hora de cada respuesta del cuestionario a candidatos.
// Una respuesta solo cambia de hora cuando cambia su texto: releer o guardar sin tocar nada no la reescribe.

export function answerTimes(
  prevAnswers: Record<string, string>,
  prevAt: Record<string, string>,
  clean: Record<string, string>,
  now: string,
): Record<string, string> {
  const out: Record<string, string> = {};
  for (const [id, value] of Object.entries(clean)) {
    out[id] = prevAnswers[id] === value ? (prevAt[id] ?? now) : now;
  }
  return out;
}

// Cada envío guarda una copia de lo que se respondió en ese momento; se conservan los últimos.
export function nextSubmissions<T>(history: T[], snapshot: T, keep = 20): T[] {
  return [...history, snapshot].slice(-keep);
}
