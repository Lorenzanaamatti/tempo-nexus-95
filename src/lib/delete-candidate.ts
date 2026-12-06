import type { SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "@/integrations/supabase/types";

// RLS authorizes BIG C; the foreign key removes visits in the same transaction.
export async function deleteCandidate(client: SupabaseClient<Database>, id: string) {
  const { data, error } = await client.from("candidate_presentations").delete().eq("id", id).select("id").single();
  if (error) throw error;
  if (!data || data.id !== id) throw new Error("No se ha podido borrar el candidato.");
}