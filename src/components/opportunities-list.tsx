import { PaginationBar, SortTh, useServerPagination } from "@/components/pagination-bar";
import { Money } from "@/components/money";
import { Link } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { Check, Plus, Target } from "lucide-react";
import { formatEUR0 } from "@/lib/money";
import { formatDateEs } from "@/lib/dates";
import { OPPORTUNITY_STATUS_LABEL, OPPORTUNITY_STATUS_TONE, OPPORTUNITY_KIND_LABEL, OPPORTUNITY_KIND_TONE, type OpportunityStatus, type OpportunityKind } from "@/lib/opportunity-constants";
import { ExportButton } from "@/components/export-button";
import { ListSkeleton, EmptyState } from "@/components/list-states";
import { OpportunityIntakeDialog } from "@/components/opportunity-intake-dialog";
import { OpportunityImportDialog } from "@/components/opportunity-import-dialog";
import { OpportunityArchiveButton } from "@/components/opportunity-archive-button";
import { ConfirmDeleteButton } from "@/components/confirm-delete-button";
import { OpportunityToPitchButton } from "@/components/opportunity-to-pitch-button";
import { DirectorActionsMenu, ProductoraActionsMenu } from "@/components/productora-actions-menu";
import { linkCompanies } from "@/lib/opportunity-intake";
import { moveProductoraToPartners } from "@/lib/espanolas-actions";

import {
  OPP_PHASE_LABEL,
  OPP_PHASE_TONE,
  OPP_PRIORITY_LABEL,
  OPP_TYPE_LABEL,
  type OppPhase,
  type OppPriority,
  type OppProductionType,
} from "@/lib/opportunity-production";

export type OpportunitiesListProps = {
  /** When set, the view is locked to these opportunity kinds and the kind filter is hidden. */
  fixedKinds?: OpportunityKind[];
  listKey?: string;
  eyebrow?: string;
  title?: string;
  description?: string;
  /** Ficha de proyecto completa: alta manual/JSON, columnas y filtros de producción. */
  productionMode?: boolean;
};

type OppSortKey = "title" | "kind" | "probability_pct" | "estimated_value" | "detected_date" | "expected_close_date" | "created_at";

export function OpportunitiesList({
  fixedKinds,
  listKey = "oportunidades",
  eyebrow = "Pipeline",
  title = "OPORTUNIDADES",
  description = "Oportunidades detectadas, candidatos, estado, probabilidad y próximas acciones.",
  productionMode = false,
}: OpportunitiesListProps) {
  const qc = useQueryClient();
  const kindOptions = fixedKinds ?? (Object.keys(OPPORTUNITY_KIND_LABEL) as OpportunityKind[]);
  const [q, setQ] = useState("");
  const [newTitle, setNewTitle] = useState("");
  const [newKind, setNewKind] = useState<OpportunityKind>(fixedKinds?.[0] ?? "pitch");
  const [newCompany, setNewCompany] = useState<string>("");
  const [newResponsible, setNewResponsible] = useState<string>("");
  const [newDetectedDate, setNewDetectedDate] = useState<string>("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [kindFilter, setKindFilter] = useState<string>("all");
  const [faseFilter, setFaseFilter] = useState<string>("all");
  const [tipoFilter, setTipoFilter] = useState<string>("all");
  const [archivedFilter, setArchivedFilter] = useState<string>("activas");
  const [creating, setCreating] = useState(false);

  const pg = useServerPagination<OppSortKey>({ list: listKey,
    sortKey: "created_at",
    sortDir: "desc",
    pageSize: 50,
    deps: [q, statusFilter, kindFilter, faseFilter, tipoFilter, archivedFilter],
  });


  const { data: result, isLoading, error } = useQuery({
    queryKey: ["opportunities", listKey, q, statusFilter, kindFilter, faseFilter, tipoFilter, archivedFilter, pg.page, pg.pageSize, pg.sortKey, pg.sortDir],
    queryFn: async () => {
      let query = (supabase as any)
        .from("opportunities")
        .select(
          "id, title, titulo_alt, kind, responsible_person_id, tipo_produccion, genero_produccion, paises, es_coproduccion, presupuesto_min, presupuesto_max, presupuesto_texto, fase, prioridad, director_text, director:directors(full_name), target_production_id, target_production_text, target_production:productions!opportunities_target_production_id_fkey(title, year), statuses, probability_pct, estimated_value, detected_date, expected_close_date, last_contact_date, archived_at, archived_reason, created_at, kept_at, partner_company:production_companies!opportunities_partner_company_id_fkey(name), companies:opportunity_partner_companies(is_primary, company:production_companies(id, name)), partner_name, responsible:people(full_name), candidates:opportunity_candidates(composer_id, composer:composers(full_name, artistic_name))",
          { count: "exact" },
        );
      if (q.trim()) query = query.ilike("title", `%${q.trim()}%`);
      if (fixedKinds) query = query.in("kind", fixedKinds);
      else if (kindFilter !== "all") query = query.eq("kind", kindFilter);
      if (statusFilter !== "all") query = query.contains("statuses", [statusFilter]);
      if (productionMode && faseFilter !== "all") query = query.eq("fase", faseFilter);
      if (productionMode && tipoFilter !== "all") query = query.eq("tipo_produccion", tipoFilter);
      if (archivedFilter === "activas") query = query.is("archived_at", null);
      else if (archivedFilter === "archivadas") query = query.not("archived_at", "is", null);
      const { data, error, count } = await pg.applyTo(query);
      if (error) throw error;
      return { rows: (data ?? []) as any[], count: count ?? 0 };
    },

    placeholderData: (prev) => prev,
  });

  const rows = result?.rows ?? [];
  const total = result?.count ?? 0;

  const Th = (props: { k: OppSortKey; children: React.ReactNode; className?: string }) => (
    <SortTh k={props.k} sortKey={pg.sortKey} sortDir={pg.sortDir} onSort={pg.toggleSort} className={props.className}>
      {props.children}
    </SortTh>
  );

  const companiesQ = useQuery({
    queryKey: ["production-companies-mini"],
    queryFn: async () => {
      const { data, error } = await (supabase as any).from("production_companies").select("id, name").is("deprecated_at", null).order("name");
      if (error) throw error;
      return data ?? [];
    },
  });

  const peopleICQ = useQuery({
    queryKey: ["people-ic"],
    queryFn: async () => {
      const { data, error } = await supabase.from("ic_team").select("id, full_name").eq("role", "ic_team").order("full_name");
      if (error) throw error;
      return data ?? [];
    },
  });

  async function create() {
    if (!newTitle.trim()) return;
    setCreating(true);
    const { data: inserted, error } = await (supabase as any).from("opportunities").insert({
      title: newTitle.trim(),
      kind: newKind,
      partner_company_id: newCompany || null,
      responsible_person_id: newResponsible || null,
      detected_date: newDetectedDate || null,
    }).select("id").single();
    setCreating(false);
    if (error) return toast.error(error.message);
    if (newCompany && inserted?.id) await linkCompanies(inserted.id, [newCompany]).catch(() => {});
    setNewTitle("");
    setNewKind(fixedKinds?.[0] ?? "pitch");
    setNewCompany("");
    setNewResponsible("");
    setNewDetectedDate("");
    toast.success("Oportunidad creada");
    qc.invalidateQueries({ queryKey: ["opportunities"] });
  }

  async function keep(id: string) {
    const { error } = await (supabase as any).from("opportunities").update({ kept_at: new Date().toISOString() }).eq("id", id);
    if (error) return toast.error(error.message);
    toast.success("Se mantiene en seguimiento");
    qc.invalidateQueries({ queryKey: ["opportunities"] });
  }

  async function remove(id: string) {
    const { error } = await (supabase as any).from("opportunities").delete().eq("id", id);
    if (error) return toast.error(error.message);
    toast.success("Oportunidad eliminada");
    qc.invalidateQueries({ queryKey: ["opportunities"] });
  }


  return (
    <div className="mx-auto w-full min-w-0 max-w-[1700px] px-4 py-6 sm:px-6 sm:py-10">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-6 border-b border-border pb-6">
        <div className="min-w-0">
          <p className="smallcaps text-muted-foreground">{eyebrow}</p>
          <h1 className="mt-1 font-display text-4xl title-caps sm:text-5xl">{title}</h1>
          <p className="mt-2 max-w-xl text-sm text-muted-foreground">{description}</p>
        </div>
        <div className="flex w-full min-w-0 flex-wrap items-center gap-2 sm:w-auto">
          {!fixedKinds && (
            <Select value={kindFilter} onValueChange={setKindFilter}>
              <SelectTrigger className="w-56 rounded-sm"><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos los tipos</SelectItem>
                {(Object.keys(OPPORTUNITY_KIND_LABEL) as OpportunityKind[]).map((k) => (
                  <SelectItem key={k} value={k}>{OPPORTUNITY_KIND_LABEL[k]}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-48 rounded-sm"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todos los estados</SelectItem>
              {(Object.keys(OPPORTUNITY_STATUS_LABEL) as OpportunityStatus[]).map((s) => (
                <SelectItem key={s} value={s}>{OPPORTUNITY_STATUS_LABEL[s]}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={archivedFilter} onValueChange={setArchivedFilter}>
            <SelectTrigger className="w-40 rounded-sm"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="activas">Activas</SelectItem>
              <SelectItem value="archivadas">Archivadas</SelectItem>
              <SelectItem value="all">Todas</SelectItem>
            </SelectContent>
          </Select>

          {productionMode && (
            <>
              <Select value={tipoFilter} onValueChange={setTipoFilter}>
                <SelectTrigger className="w-40 rounded-sm"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todos los tipos</SelectItem>
                  {(Object.keys(OPP_TYPE_LABEL) as OppProductionType[]).map((k) => (
                    <SelectItem key={k} value={k}>{OPP_TYPE_LABEL[k]}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select value={faseFilter} onValueChange={setFaseFilter}>
                <SelectTrigger className="w-44 rounded-sm"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todas las fases</SelectItem>
                  {(Object.keys(OPP_PHASE_LABEL) as OppPhase[]).map((k) => (
                    <SelectItem key={k} value={k}>{OPP_PHASE_LABEL[k]}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </>
          )}
          <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Buscar oportunidad…" className="w-full rounded-sm sm:w-56" />
          {productionMode && (
            <div className="flex flex-wrap gap-2">
              <OpportunityIntakeDialog />
              <OpportunityImportDialog />
            </div>
          )}

          <ExportButton
            entityLabel="Oportunidades"
            filename="oportunidades"
            sheetName="Oportunidades"
            fetchAll={async () => {
              let exportQuery = (supabase as any)
                .from("opportunities")
                .select("*, partner_company:production_companies!opportunities_partner_company_id_fkey(name), target_production:productions!opportunities_target_production_id_fkey(title, year), responsible:people(full_name), candidates:opportunity_candidates(composer:composers(full_name, artistic_name))")
                .order("created_at", { ascending: false });
              if (fixedKinds) exportQuery = exportQuery.in("kind", fixedKinds);
              const { data, error } = await exportQuery;
              if (error) throw error;
              return data ?? [];
            }}
            fields={[
              { key: "title", label: "Oportunidad", get: (r: any) => r.title },
              { key: "kind", label: "Tipo", get: (r: any) => OPPORTUNITY_KIND_LABEL[(r.kind ?? "pitch") as OpportunityKind] },
              { key: "partner", label: "Partner", get: (r: any) => r.partner_company?.name || r.partner_name },
              { key: "production", label: "Producción", get: (r: any) => r.target_production?.title || r.target_production_text },
              { key: "candidates", label: "Candidatos", get: (r: any) => (r.candidates ?? []).map((c: any) => c.composer?.artistic_name || c.composer?.full_name).filter(Boolean) },
              { key: "statuses", label: "Estado", get: (r: any) => (r.statuses ?? []).map((s: OpportunityStatus) => OPPORTUNITY_STATUS_LABEL[s] ?? s) },
              { key: "probability_pct", label: "Probabilidad %", get: (r: any) => r.probability_pct },
              { key: "estimated_value", label: "Valor estimado (€)", get: (r: any) => r.estimated_value },
              { key: "detected_date", label: "Detectada", get: (r: any) => r.detected_date },
              { key: "expected_close_date", label: "Cierre estimado", get: (r: any) => r.expected_close_date },
              { key: "last_contact_date", label: "Último contacto", get: (r: any) => r.last_contact_date },
              { key: "responsible", label: "Responsable", get: (r: any) => r.responsible?.full_name },
              { key: "notes", label: "Notas", default: false, get: (r: any) => r.notes },
              { key: "created_at", label: "Entrada", default: true, get: (r: any) => r.created_at },
            ]}
          />
        </div>
      </div>

      {!productionMode && (
      <div className="mb-6 grid grid-cols-1 gap-2 rounded-sm border border-dashed border-border p-4 sm:grid-cols-12">
        <Input value={newTitle} onChange={(e) => setNewTitle(e.target.value)} placeholder="Oportunidad detectada…" className="sm:col-span-3" />
        <div className="sm:col-span-3">
          <Select value={newKind} onValueChange={(v) => setNewKind(v as OpportunityKind)}>
            <SelectTrigger><SelectValue /></SelectTrigger>
            <SelectContent>
              {kindOptions.map((k) => (
                <SelectItem key={k} value={k}>{OPPORTUNITY_KIND_LABEL[k]}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="sm:col-span-3">
          <Select value={newCompany || undefined} onValueChange={setNewCompany}>
            <SelectTrigger><SelectValue placeholder="Productora…" /></SelectTrigger>
            <SelectContent>
              {(companiesQ.data ?? []).map((c: any) => (
                <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="sm:col-span-1">
          <Select value={newResponsible || undefined} onValueChange={setNewResponsible}>
            <SelectTrigger><SelectValue placeholder="Responsable…" /></SelectTrigger>
            <SelectContent>
              {(peopleICQ.data ?? []).map((p: any) => (
                <SelectItem key={p.id} value={p.id}>{p.full_name}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <Input type="date" value={newDetectedDate} onChange={(e) => setNewDetectedDate(e.target.value)} className="sm:col-span-1" />
        <Button onClick={create} disabled={creating} className="sm:col-span-1"><Plus className="h-4 w-4" /></Button>
      </div>
      )}

      {isLoading ? (
        <ListSkeleton rows={6} />
      ) : error ? (
        <EmptyState
          title="No se han podido cargar las oportunidades"
          description={(error as Error).message}
          action={{ label: "Reintentar", onClick: () => qc.invalidateQueries({ queryKey: ["opportunities"] }) }}
        />
      ) : !rows.length ? (

        q ? (
          <EmptyState variant="filtered" title="Ningún resultado" description="Ninguna oportunidad coincide con la búsqueda actual." action={{ label: "Limpiar búsqueda", onClick: () => setQ("") }} />
        ) : (
          <EmptyState icon={Target} title="Sin oportunidades" description="Registra la primera oportunidad detectada con el formulario de arriba: podrás asignarle responsable, candidatos y fecha de cierre." />
        )
      ) : (
        <div className="overflow-x-auto rounded-sm border border-border">
          <table className="w-full text-base">
            <thead className="bg-muted/40 text-left">
              <tr>
                <Th k="kind">Tipo</Th>
                <Th k="title">Oportunidad</Th>
                <th className="px-3 py-2 smallcaps text-xs">{productionMode ? "Productora" : "Partner"}</th>
                {productionMode ? (
                  <>
                    <th className="px-3 py-2 smallcaps text-xs">Director</th>
                    <th className="px-3 py-2 smallcaps text-xs">País</th>
                    <th className="px-3 py-2 smallcaps text-xs">Presupuesto</th>
                    <th className="px-3 py-2 smallcaps text-xs">Fase</th>
                  </>
                ) : (
                  <th className="px-3 py-2 smallcaps text-xs">Producción</th>
                )}
                <th className="px-3 py-2 smallcaps text-xs">Candidatos</th>
                <th className="px-3 py-2 smallcaps text-xs">Estado</th>
                <th className="px-3 py-2 smallcaps text-xs">Acciones</th>
                {productionMode && <th className="px-3 py-2 smallcaps text-xs">Prioridad</th>}
                <Th k="probability_pct" className="text-right">Prob.</Th>
                <Th k="estimated_value" className="text-right">Valor est.</Th>
                <Th k="created_at">Entrada</Th>
                <Th k="detected_date">Detectada</Th>
                <Th k="expected_close_date">Cierre est.</Th>
                <th className="px-3 py-2 smallcaps text-xs">Responsable</th>

              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {rows.map((o: any) => (
                <tr key={o.id} className="hover:bg-muted/30">
                  <td className="px-3 py-2">
                    {productionMode ? (
                      <span className="rounded-sm bg-muted px-2 py-0.5 text-[10px] smallcaps">
                        {o.tipo_produccion ? OPP_TYPE_LABEL[o.tipo_produccion as OppProductionType] : "—"}
                      </span>
                    ) : (
                      <span className={`rounded-sm px-2 py-0.5 text-[10px] smallcaps ${OPPORTUNITY_KIND_TONE[(o.kind ?? "pitch") as OpportunityKind]}`}>
                        {OPPORTUNITY_KIND_LABEL[(o.kind ?? "pitch") as OpportunityKind]}
                      </span>
                    )}
                  </td>
                  <td className="px-3 py-2">
                    <Link to="/opportunities/$opportunityId" params={{ opportunityId: o.id }} className="font-display hover:underline">{o.title}</Link>
                    {productionMode && o.titulo_alt && <span className="block text-xs text-muted-foreground">{o.titulo_alt}</span>}
                    {productionMode && o.kept_at && (
                      <span className="mt-0.5 block text-[11px] text-muted-foreground">Mantenida {formatDateEs(o.kept_at)}</span>
                    )}
                    {o.archived_at && (
                      <span className="mt-0.5 block text-[11px] text-muted-foreground">
                        Archivada {formatDateEs(o.archived_at)}{o.archived_reason ? ` · ${o.archived_reason}` : ""}
                      </span>
                    )}

                  </td>
                  <td className="px-3 py-2 text-muted-foreground">
                    {(() => {
                      const list: string[] = [...(o.companies ?? [])]
                        .sort((a: any, b: any) => Number(b.is_primary) - Number(a.is_primary))
                        .map((c: any) => c.company?.name)
                        .filter(Boolean);
                      if (!list.length && (o.partner_company?.name || o.partner_name)) list.push(o.partner_company?.name || o.partner_name);
                      if (!list.length) return "—";
                      return (
                        <div className="flex flex-col items-start gap-0.5">
                          {list.map((n) => <ProductoraActionsMenu key={n} name={n} hideTargetAccounts />)}
                        </div>
                      );
                    })()}
                  </td>
                  {productionMode ? (
                    <>
                      <td className="px-3 py-2 text-muted-foreground">{(() => {
                        const names = String(o.director?.full_name || o.director_text || "").split(/\s*(?:,|;|\/|\sy\s|&)\s*/).map((x) => x.trim()).filter(Boolean);
                        return names.length ? <div className="flex flex-col items-start gap-0.5">{names.map((n) => <DirectorActionsMenu key={n} name={n} />)}</div> : "—";
                      })()}</td>
                      <td className="px-3 py-2 text-muted-foreground">
                        {(o.paises ?? []).join(" / ") || "—"}
                        {o.es_coproduccion && <span className="ml-1 rounded-sm bg-muted px-1 text-[10px] smallcaps">Copro</span>}
                      </td>
                      <td className="px-3 py-2 tabular-nums text-muted-foreground">
                        {o.presupuesto_min || o.presupuesto_max
                          ? `${o.presupuesto_min ? formatEUR0(o.presupuesto_min) : "—"} – ${o.presupuesto_max ? formatEUR0(o.presupuesto_max) : "abierto"}`
                          : o.presupuesto_texto || "—"}
                      </td>
                      <td className="px-3 py-2">
                        {o.fase ? (
                          <span className={`rounded-sm px-2 py-0.5 text-[10px] smallcaps ${OPP_PHASE_TONE[o.fase as OppPhase]}`}>{OPP_PHASE_LABEL[o.fase as OppPhase]}</span>
                        ) : "—"}
                      </td>
                    </>
                  ) : (
                    <td className="px-3 py-2 text-muted-foreground">
                      {(o.kind ?? "pitch") === "pitch"
                        ? (o.target_production?.title || o.target_production_text || "—")
                        : "—"}
                    </td>
                  )}
                  <td className="px-3 py-2 text-muted-foreground">
                    {(o.candidates ?? []).slice(0, 3).map((c: any) => c.composer?.artistic_name || c.composer?.full_name).filter(Boolean).join(", ") || "—"}
                    {(o.candidates?.length ?? 0) > 3 && <span className="text-xs"> +{o.candidates.length - 3}</span>}
                  </td>
                  <td className="px-3 py-2">
                    <div className="flex flex-wrap gap-1">
                      {(o.statuses ?? []).map((s: OpportunityStatus) => (
                        <span key={s} className={`rounded-sm px-2 py-0.5 text-[10px] smallcaps ${OPPORTUNITY_STATUS_TONE[s]}`}>{OPPORTUNITY_STATUS_LABEL[s]}</span>
                      ))}
                    </div>
                  </td>
                  <td className="px-3 py-2">
                    <div className="flex flex-wrap items-center justify-start gap-1">
                      {listKey === "oportunidades-partners" && !o.archived_at && (o.partner_company?.name || o.partner_name) && (
                        <Button variant="ghost" size="sm" className="h-8 px-2 text-xs" onClick={() => void moveProductoraToPartners(o.partner_company?.name || o.partner_name).then(() => { qc.invalidateQueries({ queryKey: ["opportunities"] }); qc.invalidateQueries({ queryKey: ["partners"] }); })}>
                          Mover a Partners
                        </Button>
                      )}
                      {productionMode && (
                        <Button variant="ghost" size="sm" className="h-8 gap-1 px-2 text-xs" onClick={() => void keep(o.id)} title={o.kept_at ? `Revisada ${formatDateEs(o.kept_at)}` : "Mantener en seguimiento"}>
                          <Check className="h-3.5 w-3.5" /> Mantener
                        </Button>
                      )}
                      {productionMode && <OpportunityToPitchButton opportunity={o} onDone={() => qc.invalidateQueries({ queryKey: ["opportunities"] })} />}
                      <OpportunityArchiveButton opportunityId={o.id} archivedAt={o.archived_at} onDone={() => qc.invalidateQueries({ queryKey: ["opportunities"] })} />
                      <ConfirmDeleteButton
                        iconOnly={!productionMode}
                        title={`Eliminar “${o.title}”`}
                        description="Elimina la oportunidad de forma permanente. Úsalo solo si la creaste por error; si simplemente ha expirado, archívala."
                        onConfirm={() => void remove(o.id)}
                      />
                    </div>
                  </td>
                  {productionMode && (
                    <td className="px-3 py-2 text-muted-foreground">
                      {o.prioridad ? OPP_PRIORITY_LABEL[o.prioridad as OppPriority] : "—"}
                    </td>
                  )}
                  <td className="px-3 py-2 text-right tabular-nums text-muted-foreground">{o.probability_pct != null ? `${o.probability_pct}%` : "—"}</td>
                  <td className="px-3 py-2 text-right tabular-nums"><Money value={o.estimated_value} /></td>
                  <td className="px-3 py-2 text-muted-foreground tabular-nums">{formatDateEs(o.created_at)}</td>
                  <td className="px-3 py-2 text-muted-foreground tabular-nums">{formatDateEs(o.detected_date)}</td>
                  <td className="px-3 py-2 text-muted-foreground tabular-nums">{formatDateEs(o.expected_close_date)}</td>
                  <td className="px-3 py-2 text-muted-foreground">{o.responsible?.full_name ?? "—"}</td>

                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <PaginationBar
        page={pg.page}
        pageCount={pg.pageCountOf(total)}
        pageSize={pg.pageSize}
        total={total}
        onPageChange={pg.setPage}
        onPageSizeChange={pg.setPageSize}
        label="oportunidades"
      />
    </div>
  );
}