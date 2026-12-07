import { ExportRowsButton } from "@/components/export-rows-button";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/lib/auth-context";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { TASK_AREAS, TASK_AREA_LABEL, TASK_AREA_TONE, type TaskArea } from "@/lib/task-areas";
import { TASK_STATUSES, TASK_STATUS_LABEL, TASK_STATUS_TONE, todayISO, type TaskStatus } from "@/lib/task-status";
import { useMyPersonId, useMyDueTaskCount } from "@/lib/use-my-tasks";
import { usePendingAssignments, useRespondAssignment } from "@/lib/use-notifications";
import { useNewTaskDialog } from "@/components/new-task-dialog";
import { ListSkeleton, EmptyState } from "@/components/list-states";
import { toast } from "sonner";
import { Plus, CheckCircle2, AlertTriangle } from "lucide-react";
import { formatDateEs } from "@/lib/dates";
import { cn } from "@/lib/utils";
import { canImportTasks } from "@/lib/task-import";
import { TaskEditDialog, deleteTask } from "@/components/task-edit-dialog";
import { TaskDuplicatesDialog, useDuplicatePairs } from "@/components/task-duplicates-dialog";
import { ConfirmDeleteButton } from "@/components/confirm-delete-button";
import { Pencil, Copy } from "lucide-react";

export const Route = createFileRoute("/_authenticated/_admin/tareas")({
  validateSearch: (s: Record<string, unknown>): { filter?: string } => ({
    filter: typeof s.filter === "string" ? s.filter : undefined,
  }),
  component: TareasPage,
});

type Row = {
  id: string;
  title: string;
  area: TaskArea | null;
  subarea: string | null;
  entry_date: string | null;
  due_date: string | null;
  status: TaskStatus;
  done: boolean;
  assignee_person_id: string | null;
  assignee?: { id: string; full_name: string } | null;
  production_id: string | null;
  production?: { id: string; title: string } | null;
  notes: string | null;
  client: string | null;
};

const SELECT =
  "id, title, notes, client, area, subarea, entry_date, due_date, status, done, assignee_person_id, assignee:people!actions_assignee_person_id_fkey(id, full_name), production_id, production:productions(id, title)";

function TareasPage() {
  const { user } = useAuth();
  const { open: openNewTask, lastCreatedTaskId, clearLastCreated } = useNewTaskDialog();
  const qc = useQueryClient();
  const personId = useMyPersonId().data ?? null;
  const dueCount = useMyDueTaskCount().data ?? 0;
  const pendingQ = usePendingAssignments(personId);
  const respond = useRespondAssignment();
  const pendingAssignments = pendingQ.data ?? [];

  const [areaFilter, setAreaFilter] = useState<string>("all");
  const [statusFilter, setStatusFilter] = useState<string>("pending");
  const [q, setQ] = useState("");
  const { filter } = Route.useSearch();
  const nav = Route.useNavigate();
  const onlyToday = filter === "hoy";

  // Tras crear una tarea, reseteamos los filtros UNA vez para que se vea,
  // y limpiamos la marca para que no vuelva a interferir con los filtros.
  useEffect(() => {
    if (!lastCreatedTaskId) return;
    setAreaFilter("all");
    setStatusFilter("all");
    setQ("");
    if (onlyToday) nav({ search: {} });
    clearLastCreated();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lastCreatedTaskId]);

  const peopleQ = useQuery({
    queryKey: ["people-ic-team"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("people").select("id, full_name").eq("role", "ic_team").order("full_name");
      if (error) throw error;
      return data ?? [];
    },
  });

  const tasksQ = useQuery({
    queryKey: ["tasks", personId, user?.id, areaFilter, statusFilter],
    queryFn: async () => {
      let query = (supabase as any).from("actions").select(SELECT).eq("kind", "tarea");
      const filters = [
        personId ? `assignee_person_id.eq.${personId}` : null,
        user?.id ? `requester_user_id.eq.${user.id}` : null,
      ].filter(Boolean) as string[];
      if (!filters.length) return [] as Row[];
      query = query.or(filters.join(","));
      if (areaFilter !== "all") query = query.eq("area", areaFilter);
      if (statusFilter === "pending") query = query.eq("done", false);
      else if (statusFilter !== "all") query = query.eq("status", statusFilter);
      const { data, error } = await query
        .order("done")
        .order("due_date", { ascending: true, nullsFirst: false })
        .order("created_at", { ascending: false });
      if (error) throw error;
      return (data ?? []) as Row[];
    },
  });

  const needle = q.trim().toLowerCase();
  const rows = (tasksQ.data ?? [])
    .filter((t) => !needle || [t.title, t.subarea, t.client, t.notes, t.assignee?.full_name].some((v) => (v ?? "").toLowerCase().includes(needle)))
    .filter((t) => !onlyToday || (t.due_date != null && t.due_date <= todayISO()));

  const [editId, setEditId] = useState<string | null>(null);
  const [dupOpen, setDupOpen] = useState(false);
  const { pairs, ignore } = useDuplicatePairs(tasksQ.data ?? []);

  async function removeTask(id: string) {
    try {
      await deleteTask(id);
      toast.success("Tarea eliminada");
      qc.invalidateQueries({ queryKey: ["tasks"] });
      qc.invalidateQueries({ queryKey: ["my-due-tasks"] });
    } catch (e) { toast.error(e instanceof Error ? e.message : "No se ha podido eliminar"); }
  }

  async function patch(id: string, values: Record<string, unknown>) {
    const { error } = await (supabase as any).from("actions").update(values).eq("id", id);
    if (error) { toast.error(error.message); return; }
    qc.invalidateQueries({ queryKey: ["tasks"] });
    qc.invalidateQueries({ queryKey: ["my-due-tasks"] });
    qc.invalidateQueries({ queryKey: ["task-inbox"] });
  }

  const today = todayISO();

  return (
    <div className="mx-auto w-full min-w-0 max-w-[1700px] px-4 py-6 sm:px-6 sm:py-8">
      <div className="mb-6 flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="smallcaps text-muted-foreground">Tareas</p>
          <h1 className="font-display text-4xl title-caps">Qué hay que hacer</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Área, responsable, fecha de entrada, fecha de entrega y estado en una sola lista.
          </p>
        </div>
        <div className="flex min-w-0 flex-wrap items-center gap-3">
          <div className="rounded-sm border border-primary/40 bg-primary/10 px-3 py-2 text-center">
            <div className="font-display text-2xl leading-none text-primary">{dueCount}</div>
            <div className="smallcaps text-[10px] text-muted-foreground">pendientes hoy</div>
          </div>
          {pairs.length > 0 && (
            <Button variant="outline" onClick={() => setDupOpen(true)} className="border-destructive/50 text-destructive">
              <Copy className="mr-1 h-4 w-4" /> {pairs.length} posible{pairs.length > 1 ? "s" : ""} duplicado{pairs.length > 1 ? "s" : ""}
            </Button>
          )}
          <ExportRowsButton rows={rows} filename="tareas" sheetName="Tareas" />
          {canImportTasks(user?.email) && <Button variant="outline" asChild><Link to="/tareas/importar">Importar tareas</Link></Button>}
          <Button onClick={() => openNewTask()}><Plus className="mr-1 h-4 w-4" /> Nueva tarea</Button>
        </div>
      </div>

      {!personId && (
        <div className="mb-4 rounded-sm border border-dashed border-border bg-muted/30 p-4 text-sm text-muted-foreground">
          Tu usuario aún no está enlazado a una persona del equipo. Un administrador debe asociarte desde Equipo IC para recibir tareas.
        </div>
      )}

      {pendingAssignments.length > 0 && (
        <section className="mb-6 rounded-sm border border-primary/40 bg-primary/5 p-4">
          <h2 className="smallcaps text-[11px] text-muted-foreground">
            Te han asignado {pendingAssignments.length} tarea{pendingAssignments.length > 1 ? "s" : ""}
          </h2>
          <ul className="mt-2 divide-y divide-border">
            {pendingAssignments.map((t) => (
              <li key={t.id} className="flex flex-wrap items-center justify-between gap-2 py-2">
                <div className="min-w-0">
                  <p className="text-sm">{t.title}</p>
                  <p className="smallcaps text-[10px] text-muted-foreground">
                    {[t.subarea, t.due_date ? `entrega ${formatDateEs(t.due_date)}` : null].filter(Boolean).join(" · ") || "sin fecha"}
                  </p>
                </div>
                <div className="flex gap-2">
                  <Button
                    size="sm"
                    className="h-7"
                    disabled={respond.isPending}
                    onClick={async () => {
                      await respond.mutateAsync({ actionId: t.id, accept: true });
                      toast.success("Tarea aceptada");
                    }}
                  >
                    Aceptar
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    className="h-7"
                    disabled={respond.isPending}
                    onClick={async () => {
                      await respond.mutateAsync({ actionId: t.id, accept: false });
                      toast.success("Tarea rechazada");
                    }}
                  >
                    Rechazar
                  </Button>
                </div>
              </li>
            ))}
          </ul>
        </section>
      )}

      <div className="sticky top-0 z-30 -mx-4 mb-4 flex flex-wrap items-end gap-2 border-b border-border bg-background px-4 py-2 sm:-mx-6 sm:px-6">
        <span className="smallcaps text-xs text-muted-foreground pb-1.5">Mis tareas</span>
        <Select value={areaFilter} onValueChange={setAreaFilter}>
          <SelectTrigger className="h-8 w-[170px] text-xs"><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todas las áreas</SelectItem>
            {TASK_AREAS.map((a) => <SelectItem key={a.value} value={a.value}>{a.label}</SelectItem>)}
          </SelectContent>
        </Select>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="h-8 w-[150px] text-xs"><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="pending">Sin terminar</SelectItem>
            {TASK_STATUSES.map((s) => <SelectItem key={s.value} value={s.value}>{s.label}</SelectItem>)}
            <SelectItem value="all">Todos los estados</SelectItem>
          </SelectContent>
        </Select>
        <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Buscar tarea…" className="h-8 max-w-[220px] text-sm" />
        <button
          type="button"
          onClick={() => nav({ search: onlyToday ? {} : { filter: "hoy" } })}
          className={cn(
            "rounded-sm border border-border px-3 py-1.5 text-xs smallcaps",
            onlyToday ? "bg-primary text-primary-foreground" : "hover:bg-muted",
          )}
        >
          Para hoy
        </button>
        <span className="ml-auto text-xs text-muted-foreground">{rows.length} tarea(s)</span>
      </div>

      {tasksQ.isLoading ? (
        <ListSkeleton rows={6} />
      ) : tasksQ.isError ? (
        <div role="alert" className="rounded-sm border border-destructive/40 bg-destructive/5 p-4 text-sm">
          <p className="font-medium">No se han podido cargar las tareas.</p>
          <p className="mt-1 text-muted-foreground">{(tasksQ.error as any)?.message ?? "Error desconocido"}</p>
          <Button size="sm" variant="outline" className="mt-3" onClick={() => tasksQ.refetch()}>Reintentar</Button>
        </div>
      ) : !rows.length ? (
        <EmptyState icon={CheckCircle2} title="Todo al día" description="No hay tareas pendientes con los filtros actuales." action={{ label: "Nueva tarea", onClick: () => openNewTask() }} />
      ) : (
        <ul className="divide-y divide-border rounded-sm border border-border">
          {rows.map((t) => {
            const overdue = !t.done && t.due_date && t.due_date < today;
            const dueToday = !t.done && t.due_date === today;
            return (
              <li
                key={t.id}
                className={cn(
                  "px-3 py-3",
                  t.done && "opacity-60",
                  overdue && "border-l-2 border-destructive bg-destructive/5",
                )}
              >
                <div className="flex items-start gap-3">
                  <Checkbox
                    className="mt-1"
                    checked={t.done}
                    onCheckedChange={(v) => patch(t.id, { status: v ? "hecha" : "pendiente" })}
                  />
                  <div className="min-w-0 flex-1">
                    <button type="button" onClick={() => setEditId(t.id)} className={cn("text-left text-sm hover:underline", t.done && "line-through")}>{t.title}</button>
                    {t.client && <span className="ml-2 text-xs text-muted-foreground">· {t.client}</span>}
                    {t.notes && <p className="mt-0.5 line-clamp-1 text-xs text-muted-foreground">{t.notes}</p>}
                    <div className="mt-1 flex flex-wrap items-center gap-1.5 text-[11px]">
                      {t.area && (
                        <span className={cn("rounded-sm px-1.5 py-0.5 smallcaps", TASK_AREA_TONE[t.area])}>
                          {TASK_AREA_LABEL[t.area]}
                        </span>
                      )}
                      {t.subarea && <span className="text-muted-foreground">{t.subarea}</span>}
                      {t.production && (
                        <Link
                          to="/producciones/$productionId"
                          params={{ productionId: t.production.id }}
                          className="rounded-sm bg-primary/10 px-1.5 py-0.5 smallcaps text-primary hover:underline"
                        >
                          {t.production.title}
                        </Link>
                      )}
                      <span className={cn("rounded-sm px-1.5 py-0.5 smallcaps", TASK_STATUS_TONE[t.status] ?? "")}>
                        {TASK_STATUS_LABEL[t.status] ?? t.status}
                      </span>
                      <span className="text-muted-foreground">Entrada {formatDateEs(t.entry_date)}</span>
                      <span className={cn("text-muted-foreground", dueToday && "text-primary")}>
                        Entrega {formatDateEs(t.due_date)}
                        {dueToday ? " · hoy" : ""}
                      </span>
                      {overdue && (
                        <span className="inline-flex items-center gap-1 rounded-sm bg-destructive px-1.5 py-0.5 font-semibold smallcaps text-destructive-foreground">
                          <AlertTriangle className="h-3 w-3" aria-hidden /> Vencida
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="flex shrink-0 flex-wrap items-center justify-end gap-1.5">
                    <Select
                      value={t.assignee_person_id ?? "none"}
                      onValueChange={(v) => patch(t.id, { assignee_person_id: v === "none" ? null : v })}
                    >
                      <SelectTrigger className="h-7 w-[150px] text-xs"><SelectValue placeholder="Responsable" /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="none">Sin responsable</SelectItem>
                        {(peopleQ.data ?? []).map((p) => (
                          <SelectItem key={p.id} value={p.id}>{p.full_name}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <Select value={t.status} onValueChange={(v) => patch(t.id, { status: v })}>
                      <SelectTrigger className="h-7 w-[120px] text-xs"><SelectValue /></SelectTrigger>
                      <SelectContent>
                        {TASK_STATUSES.map((s) => <SelectItem key={s.value} value={s.value}>{s.label}</SelectItem>)}
                      </SelectContent>
                    </Select>
                    <Input
                      type="date"
                      value={t.due_date ?? ""}
                      onChange={(e) => patch(t.id, { due_date: e.target.value || null })}
                      className="h-7 w-[140px] text-xs"
                      title="Fecha de entrega"
                    />
                    <Button variant="ghost" size="sm" aria-label="Editar tarea" title="Editar tarea" onClick={() => setEditId(t.id)}>
                      <Pencil className="h-4 w-4" />
                    </Button>
                    <ConfirmDeleteButton iconOnly title="¿Eliminar esta tarea?" description={t.title} onConfirm={() => removeTask(t.id)} />
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      )}
      <TaskEditDialog taskId={editId} onClose={() => setEditId(null)} />
      <TaskDuplicatesDialog open={dupOpen} onClose={() => setDupOpen(false)} pairs={pairs} ignore={ignore} />
    </div>
  );
}
