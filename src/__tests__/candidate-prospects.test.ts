import { expect, test } from "bun:test";
import { prospectsWithoutPresentation, questionnaireBadge } from "@/lib/candidate-prospects";

test("un cuestionario terminado se marca como recibido sin cambiar el estado del fichaje", () => {
  expect(questionnaireBadge({ questionnaire_status: "terminado" })).toBe("Cuestionario recibido");
  expect(questionnaireBadge({ questionnaire_status: "empezado" })).toBe("Cuestionario en curso");
  expect(questionnaireBadge(null)).toBeNull();
});

test("un fichaje con presentación no se puede volver a seleccionar para crear otra", () => {
  const prospects = [{ id: "p1", nombre: "Una" }, { id: "p2", nombre: "Otra" }];
  const presentations = [{ roster_prospect_id: "p1" }, { roster_prospect_id: null }];
  expect(prospectsWithoutPresentation(prospects, presentations)).toEqual([{ id: "p2", nombre: "Otra" }]);
});
