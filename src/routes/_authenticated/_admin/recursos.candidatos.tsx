import { createFileRoute, Link } from "@tanstack/react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Fragment, useEffect, useMemo, useState, type ReactNode } from "react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { useCurrentRole } from "@/lib/use-role";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { QUESTIONNAIRE } from "@/components/candidate/questionnaire";
import { Trash2 } from "lucide-react";
import { deleteCandidate } from "@/lib/delete-candidate";
import { AlertDialog, AlertDialogContent, AlertDialogHeader, AlertDialogTitle, AlertDialogDescription, AlertDialogFooter, AlertDialogCancel } from "@/components/ui/alert-dialog";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { CandidateResponsesTable } from "@/components/candidate/responses-table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { getOrCreateProspectPresentation, prospectsWithoutPresentation, type CandidateProspectChoice } from "@/lib/candidate-prospects";

export const Route = createFileRoute("/_authenticated/_admin/recursos/candidatos")({
  validateSearch: (search: Record<string, unknown>): { presentationId?: string } =>
    typeof search.presentationId === "string" ? { presentationId: search.presentationId } : {},
  component: CandidatosPage,
  head: () => ({ meta: [
    { title: "Presentación a candidatos | Interesante Compañía" },
    { name: "description", content: "Gestión privada de enlaces, respuestas y visitas de candidatos de Interesante Compañía." },
    { property: "og:title", content: "Presentación a candidatos | Interesante Compañía" },
    { property: "og:description", content: "Gestión privada de enlaces, respuestas y visitas de candidatos de Interesante Compañía." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
});

const TOTAL = 7;
const PUBLIC_ORIGIN = "https://interesante.app";
const fmt = (iso: string | null) =>
  iso ? new Date(iso).toLocaleString("es-ES", { day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit" }) : "—";
function fmtDur(s: number) {
  if (!s) return "—";
  if (s < 60) return `${s} s`;
  const m = Math.floor(s / 60);
  return m < 60 ? `${m} min ${s % 60} s` : `${Math.floor(m / 60)} h ${m % 60} min`;
}
const QLABEL: Record<string, string> = { sin_empezar: "Sin empezar", empezado: "Empezado", terminado: "Terminado" };
const QFIELD_LABEL: Record<string, string> = Object.fromEntries(QUESTIONNAIRE.flatMap((s) => s.fields.map((f) => [f.id, f.label])));
type SortKey = "created_at" | "first_access_at" | "last_access_at" | "name";

function CandidatosPage() {
  const { isBigC, loading } = useCurrentRole();
  const qc = useQueryClient();
  const { presentationId } = Route.useSearch();
  const [form, setForm] = useState({ rosterProspectId: "", name: "", email: "", notes: "" });
  const [sort, setSort] = useState<{ key: SortKey; asc: boolean }>({ key: "created_at", asc: false });
  const [openId, setOpenId] = useState<string | null>(presentationId ?? null);
  const [toDelete, setToDelete] = useState<{ id: string; name: string } | null>(null);

  useEffect(() => {
    if (presentationId) setOpenId(presentationId);
  }, [presentationId]);

  const { data = [], isLoading } = useQuery({
    queryKey: ["candidate-presentations"],
    enabled: isBigC,
    queryFn: async () => {
      const { data, error } = await supabase.from("candidate_presentations").select("*").order("created_at", { ascending: false });
      if (error) throw error;
      return data ?? [];
    },
  });

  const prospectsQuery = useQuery({
    queryKey: ["candidate-prospect-choices"],
    enabled: isBigC,
    queryFn: async () => {
      const { data, error } = await supabase.from("roster_prospects").select("id, nombre, rol, ciudad, pais, estado").order("nombre");
      if (error) throw error;
      return (data ?? []) as CandidateProspectChoice[];
    },
  });
  const prospects = prospectsQuery.data ?? [];

  const visits = useQuery({
    queryKey: ["candidate-presentation-visits", openId],
    enabled: isBigC && !!openId,
    queryFn: async () => {
      if (!openId) return [];
      const { data, error } = await supabase.from("candidate_presentation_visits").select("*")
        .eq("presentation_id", openId).order("started_at", { ascending: false });
      if (error) throw error;
      return data ?? [];
    },
  });

  const create = useMutation({
    mutationFn: async () => {
      const prospect = prospects.find((row) => row.id === form.rosterProspectId);
      if (!prospect) throw new Error("Selecciona una ficha de «Quiero fichar a».");
      return getOrCreateProspectPresentation(prospect, { email: form.email, notes: form.notes });
    },
    onSuccess: async ({ token }) => {
      setForm({ rosterProspectId: "", name: "", email: "", notes: "" });
      await Promise.all([
        qc.invalidateQueries({ queryKey: ["candidate-presentations"] }),
        qc.invalidateQueries({ queryKey: ["candidate-prospect-presentations"] }),
      ]);
      void copy(token);
    },
    onError: (e: Error) => toast.error(e.message),
  });

  const linkProspect = useMutation({
    mutationFn: async ({ id, prospectId }: { id: string; prospectId: string }) => {
      const { error } = await supabase.from("candidate_presentations").update({ roster_prospect_id: prospectId }).eq("id", id);
      if (error) throw error;
    },
    onSuccess: async () => {
      await Promise.all([
        qc.invalidateQueries({ queryKey: ["candidate-presentations"] }),
        qc.invalidateQueries({ queryKey: ["candidate-prospect-presentations"] }),
      ]);
      toast.success("Presentación vinculada con «Quiero fichar a».");
    },
    onError: (e: Error) => toast.error(e.message),
  });

  const toggle = useMutation({
    mutationFn: async ({ id, active }: { id: string; active: boolean }) => {
      const { error } = await supabase.from("candidate_presentations").update({ active }).eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["candidate-presentations"] }),
    onError: (e: Error) => toast.error(e.message),
  });

  const remove = useMutation({
    mutationFn: (id: string) => deleteCandidate(supabase, id),
    onSuccess: async (_, id) => {
      if (openId === id) setOpenId(null);
      setToDelete(null);
      qc.removeQueries({ queryKey: ["candidate-presentation-visits", id] });
      await qc.invalidateQueries({ queryKey: ["candidate-presentations"] });
      toast.success("Candidato borrado. Su enlace ya no está disponible.");
    },
    onError: () => toast.error("No se ha podido borrar el candidato. Inténtalo de nuevo."),
  });

  async function copy(token: string) {
    const url = `${PUBLIC_ORIGIN}/p/${token}`;
    try { await navigator.clipboard.writeText(url); toast.success("Enlace copiado"); }
    catch { toast.message(url); }
  }

  const rows = useMemo(() => {
    const r = [...data];
    r.sort((a, b) => {
      const va = a[sort.key] as string | null; const vb = b[sort.key] as string | null;
      if (!va && !vb) return 0; if (!va) return 1; if (!vb) return -1;
      const c = sort.key === "name" ? va.localeCompare(vb, "es") : va < vb ? -1 : va > vb ? 1 : 0;
      return sort.asc ? c : -c;
    });
    return r;
  }, [data, sort]);

  if (loading) return null;
  if (!isBigC) return <p className="p-6 text-sm text-muted-foreground">Solo BIG C puede ver esta sección.</p>;

  const Th = ({ k, children }: { k: SortKey; children: ReactNode }) => (
    <th className="px-3 py-2 text-left font-medium">
      <button type="button" className="hover:underline" onClick={() => setSort((s) => ({ key: k, asc: s.key === k ? !s.asc : k === "name" }))}>
        {children}{sort.key === k ? (sort.asc ? " ↑" : " ↓") : ""}
      </button>
    </th>
  );

  return (
    <div className="mx-auto w-full min-w-0 max-w-6xl space-y-8 overflow-hidden p-6">
      <div>
        <h1 className="font-display text-3xl font-extrabold">Presentación a candidatos</h1>
        <p className="text-sm text-muted-foreground">Cada candidato recibe un enlace único y solo ve su presentación.</p>
      </div>

      <Tabs defaultValue="responses" className="space-y-6">
        <TabsList><TabsTrigger value="responses">Respuestas</TabsTrigger><TabsTrigger value="links">Candidatos y enlaces</TabsTrigger></TabsList>
        <TabsContent value="responses"><CandidateResponsesTable rows={data} onOpen={setOpenId} /></TabsContent>
        <TabsContent value="links" className="space-y-6">
      <form className="grid gap-3 rounded-lg border bg-card p-4 sm:grid-cols-2"
        onSubmit={(e) => { e.preventDefault(); if (form.rosterProspectId) create.mutate(); }}>
        <Select value={form.rosterProspectId} onValueChange={(id) => {
          const prospect = prospects.find((row) => row.id === id);
          setForm({ ...form, rosterProspectId: id, name: prospect?.nombre ?? "" });
        }}>
          <SelectTrigger aria-label="Ficha previa de Quiero fichar a"><SelectValue placeholder="Selecciona una persona de «Quiero fichar a»" /></SelectTrigger>
          <SelectContent>
            {prospectsWithoutPresentation(prospects, data).map((prospect) => <SelectItem key={prospect.id} value={prospect.id}>{prospect.nombre}{prospect.rol ? ` · ${prospect.rol}` : ""}</SelectItem>)}
          </SelectContent>
        </Select>
        <Input placeholder="Email (opcional)" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        <Textarea className="sm:col-span-2" placeholder="Notas internas" value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} />
        <div className="sm:col-span-2"><Button type="submit" disabled={!form.rosterProspectId || create.isPending}>Crear presentación y copiar enlace</Button></div>
        <p className="text-xs text-muted-foreground sm:col-span-2">Toda presentación parte de una ficha previa de «Quiero fichar a». Si ya existe, se reutiliza el mismo enlace y sus respuestas.</p>
      </form>

      <div className="overflow-x-auto rounded-lg border bg-card">
        <table className="w-full text-sm">
          <thead className="border-b bg-muted/40">
            <tr>
              <Th k="name">Candidato</Th>
              <th className="px-3 py-2 text-left font-medium">Abierto</th>
              <Th k="first_access_at">Primer acceso</Th>
              <Th k="last_access_at">Último acceso</Th>
              <th className="px-3 py-2 text-left font-medium">Leído hasta</th>
              <th className="px-3 py-2 text-left font-medium">Visitas</th>
              <th className="px-3 py-2 text-left font-medium">Tiempo</th>
              <th className="px-3 py-2 text-left font-medium">Cuestionario</th>
              <th className="px-3 py-2 text-left font-medium">Activo</th>
              <Th k="created_at">Creado</Th>
              <th />
            </tr>
          </thead>
          <tbody>
            {isLoading && <tr><td colSpan={11} className="px-3 py-6 text-center text-muted-foreground">Cargando…</td></tr>}
            {!isLoading && rows.length === 0 && <tr><td colSpan={11} className="px-3 py-6 text-center text-muted-foreground">Aún no hay candidatos.</td></tr>}
            {rows.map((r) => {
              return (
              <Fragment key={r.id}>
                <tr className="border-b last:border-0 hover:bg-muted/30">
                  <td className="px-3 py-2">
                    <Button type="button" variant="link" className="h-auto p-0 text-left font-medium" onClick={() => setOpenId(r.id)} aria-label={`Abrir ficha de ${r.name}`}>{r.name}</Button>
                    {r.email && <div className="text-xs text-muted-foreground">{r.email}</div>}
                    {r.roster_prospect_id ? <Link to="/oportunidades/prospect/$prospectId" params={{ prospectId: r.roster_prospect_id }} className="mt-1 block text-xs text-primary hover:underline">Ver ficha de fichaje</Link> : <Badge variant="outline" className="mt-1">Sin vincular</Badge>}
                  </td>
                  <td className="px-3 py-2">{r.first_access_at ? "Sí" : "No"}</td>
                  <td className="px-3 py-2 whitespace-nowrap">{fmt(r.first_access_at)}</td>
                  <td className="px-3 py-2 whitespace-nowrap">{fmt(r.last_access_at)}</td>
                  <td className="px-3 py-2">{r.max_slide ? `${r.max_slide}/${TOTAL}` : "—"}</td>
                  <td className="px-3 py-2">{r.visit_count}</td>
                  <td className="px-3 py-2 whitespace-nowrap">{fmtDur(r.total_seconds)}</td>
                  <td className="px-3 py-2">{QLABEL[r.questionnaire_status] ?? r.questionnaire_status}</td>
                  <td className="px-3 py-2"><Switch checked={r.active} onCheckedChange={(v) => toggle.mutate({ id: r.id, active: v })} aria-label="Enlace activo" /></td>
                  <td className="px-3 py-2 whitespace-nowrap">{fmt(r.created_at)}</td>
                  <td className="px-3 py-2"><div className="flex items-center gap-2">
                    <Button size="sm" variant="outline" onClick={() => copy(r.token)}>Copiar enlace</Button>
                    <TooltipProvider><Tooltip><TooltipTrigger asChild>
                      <Button size="icon" variant="ghost" className="text-destructive" aria-label={`Borrar candidato ${r.name}`} disabled={remove.isPending} onClick={() => setToDelete({ id: r.id, name: r.name })}><Trash2 className="size-4" /></Button>
                    </TooltipTrigger><TooltipContent>Borrar candidato</TooltipContent></Tooltip></TooltipProvider>
                  </div></td>
                </tr>
              </Fragment>
              );
            })}
          </tbody>
        </table>
      </div>
        </TabsContent>
      </Tabs>
      {rows.filter((r) => r.id === openId).map((r) => {
        const ans = (r.questionnaire_answers ?? {}) as unknown as Record<string, string>;
        const ansAt = (r.questionnaire_answers_at ?? {}) as unknown as Record<string, string>;
        const subs = Array.isArray(r.questionnaire_submissions) ? (r.questionnaire_submissions as unknown as { at: string; answers: Record<string, string> }[]) : [];
        return (
          <Dialog key={r.id} open onOpenChange={(open) => { if (!open) setOpenId(null); }}>
            <DialogContent className="max-h-[90dvh] w-[calc(100%-2rem)] max-w-3xl overflow-y-auto">
              <DialogHeader>
                <DialogTitle className="pr-6 text-2xl">{r.name}</DialogTitle>
                <DialogDescription>{r.email ?? "Sin email"} · {QLABEL[r.questionnaire_status] ?? r.questionnaire_status}</DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div className="rounded-md border bg-muted/20 p-3">
                  <p className="mb-2 text-xs font-medium uppercase text-muted-foreground">Ficha previa de «Quiero fichar a»</p>
                  {r.roster_prospect_id ? (
                    <Link to="/oportunidades/prospect/$prospectId" params={{ prospectId: r.roster_prospect_id }} className="text-sm text-primary hover:underline">Abrir ficha de fichaje</Link>
                  ) : (
                    <Select onValueChange={(prospectId) => linkProspect.mutate({ id: r.id, prospectId })} disabled={linkProspect.isPending}>
                      <SelectTrigger aria-label="Vincular candidato con ficha de fichaje"><SelectValue placeholder="Vincular con una ficha existente…" /></SelectTrigger>
                      <SelectContent>
                        {prospectsWithoutPresentation(prospects, data).map((prospect) => <SelectItem key={prospect.id} value={prospect.id}>{prospect.nombre}{prospect.rol ? ` · ${prospect.rol}` : ""}</SelectItem>)}
                      </SelectContent>
                    </Select>
                  )}
                </div>
                <dl className="grid grid-cols-2 gap-3 text-sm sm:grid-cols-4">
                  <div><dt className="text-muted-foreground">Primer acceso</dt><dd>{fmt(r.first_access_at)}</dd></div>
                  <div><dt className="text-muted-foreground">Último acceso</dt><dd>{fmt(r.last_access_at)}</dd></div>
                  <div><dt className="text-muted-foreground">Leído hasta</dt><dd>{r.max_slide}/{TOTAL}</dd></div>
                  <div><dt className="text-muted-foreground">Visitas · tiempo</dt><dd>{r.visit_count} · {fmtDur(r.total_seconds)}</dd></div>
                </dl>
                      {r.notes && <p className="mb-2 text-sm"><span className="font-medium">Notas:</span> {r.notes}</p>}
                      <p className="mb-1 text-xs font-medium uppercase text-muted-foreground">
                        Cuestionario{r.questionnaire_submitted_at ? ` · enviado ${fmt(r.questionnaire_submitted_at)}` : ""}
                      </p>
                      {Object.keys(ans).length === 0 ? (
                        <p className="mb-4 text-sm text-muted-foreground">Sin respuestas.</p>
                      ) : (
                        <div className="mb-4 space-y-4">
                          {QUESTIONNAIRE.map((sec) => {
                            const filled = sec.fields.filter((f) => ans[f.id]);
                            if (!filled.length) return null;
                            return (
                              <div key={sec.title}>
                                <p className="text-sm font-semibold">{sec.title}</p>
                                <dl className="mt-1 space-y-2">
                                  {filled.map((f) => (
                                    <div key={f.id}>
                                      <dt className="text-xs text-muted-foreground">{f.label}</dt>
                                      <dd className="whitespace-pre-wrap text-sm">{ans[f.id]}</dd>
                                      {ansAt[f.id] && <dd className="text-[11px] text-muted-foreground">escrito el {fmt(ansAt[f.id])}</dd>}
                                    </div>
                                  ))}
                                </dl>
                              </div>
                            );
                          })}
                        </div>
                      )}
                      {subs.length > 0 && (
                        <div className="mb-4">
                          <p className="mb-1 text-xs font-medium uppercase text-muted-foreground">Historial de envíos</p>
                          <ul className="space-y-1 text-sm">
                            {subs.map((s, i) => (
                              <li key={`${s.at}-${i}`}>
                                <details>
                                  <summary className="cursor-pointer">
                                    {i === subs.length - 1 ? "Último envío" : `Envío ${i + 1}`} · {fmt(s.at)} · {Object.keys(s.answers ?? {}).length} respuestas
                                  </summary>
                                  <dl className="mt-1 space-y-2 pl-4">
                                    {Object.entries(s.answers ?? {}).map(([id, v]) => (
                                      <div key={id}>
                                        <dt className="text-xs text-muted-foreground">{QFIELD_LABEL[id] ?? id}</dt>
                                        <dd className="whitespace-pre-wrap text-sm">{v}</dd>
                                      </div>
                                    ))}
                                  </dl>
                                </details>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                      <p className="mb-1 text-xs font-medium uppercase text-muted-foreground">Visitas</p>
                      {visits.isLoading ? <p className="text-sm">Cargando…</p> : (visits.data ?? []).length === 0 ? <p className="text-sm text-muted-foreground">Sin visitas.</p> : (
                        <ul className="space-y-1 text-sm">
                          {(visits.data ?? []).map((v) => (
                            <li key={v.id}>{fmt(v.started_at)} · hasta {v.max_slide}/{TOTAL} · {fmtDur(v.seconds)}</li>
                          ))}
                        </ul>
                      )}
              </div>
            </DialogContent>
          </Dialog>
        );
      })}
      <AlertDialog open={toDelete !== null} onOpenChange={(open) => { if (!open && !remove.isPending) setToDelete(null); }}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>¿Borrar a {toDelete?.name}?</AlertDialogTitle>
            <AlertDialogDescription>Se borrarán su ficha, sus respuestas y el historial de visitas. El enlace enviado dejará de funcionar. Esta acción no se puede deshacer.</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={remove.isPending}>Cancelar</AlertDialogCancel>
            <Button variant="destructive" disabled={remove.isPending} onClick={() => { if (toDelete) remove.mutate(toDelete.id); }}>
              <Trash2 className="size-4" />{remove.isPending ? "Borrando…" : "Borrar candidato"}
            </Button>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
