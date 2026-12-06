import { expect, test } from "bun:test";
import { createClient } from "@supabase/supabase-js";
import type { Database } from "@/integrations/supabase/types";
import { deleteCandidate } from "@/lib/delete-candidate";

const id = "aabbccdd-0000-4000-8000-000000000001";

test("borra solo el candidato seleccionado y exige confirmación de la eliminación", async () => {
  let url = "";
  let method = "";
  const client = createClient<Database>("https://example.test", "test-key", {
    auth: { persistSession: false },
    global: { fetch: Object.assign(async (input: Parameters<typeof fetch>[0], init?: Parameters<typeof fetch>[1]) => {
      url = String(input);
      method = init?.method ?? "";
      return new Response(JSON.stringify({ id }), { status: 200, headers: { "Content-Type": "application/json" } });
    }, { preconnect: fetch.preconnect }) },
  });
  await deleteCandidate(client, id);
  expect(method).toBe("DELETE");
  expect(new URL(url).pathname).toBe("/rest/v1/candidate_presentations");
  expect(new URL(url).searchParams.get("id")).toBe(`eq.${id}`);
});

test("no indica éxito si los permisos impiden borrar el candidato", async () => {
  const client = createClient<Database>("https://example.test", "test-key", {
    auth: { persistSession: false },
    global: { fetch: Object.assign(async () => new Response(JSON.stringify({ message: "Permission denied", code: "42501" }), { status: 403, headers: { "Content-Type": "application/json" } }), { preconnect: fetch.preconnect }) },
  });
  await expect(deleteCandidate(client, id)).rejects.toMatchObject({ code: "42501" });
});