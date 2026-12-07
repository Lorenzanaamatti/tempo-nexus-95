import { useMemo, useState } from "react";
import { Download, ArrowDown, ArrowUp } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { downloadMatrixAsExcel } from "@/components/export-rows-button";
import { RESPONSE_COLUMNS, candidateResponseExportMatrix, responseAnswers, lastAnswerAt, type CandidateResponse } from "@/lib/candidate-response-table";

export function CandidateResponsesTable({ rows, onOpen }: { rows: CandidateResponse[]; onOpen: (id: string) => void }) {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [sort, setSort] = useState({ key: "sent", asc: false });
  const [downloading, setDownloading] = useState(false);
  const filtered = useMemo(() => {
    const needle = search.toLocaleLowerCase("es").trim();
    const result = rows.filter((r) => {
      if (!Object.keys(responseAnswers(r)).length) return false;
      if (status !== "all" && r.questionnaire_status !== status) return false;
      const date = r.questionnaire_submitted_at ?? lastAnswerAt(r);
      const day = date ? new Date(date).toLocaleDateString("en-CA") : "";
      if ((from && (!day || day < from)) || (to && (!day || day > to))) return false;
      return !needle || [r.name, r.email ?? "", ...Object.values(responseAnswers(r))].some((v) => v.toLocaleLowerCase("es").includes(needle));
    });
    const col = RESPONSE_COLUMNS.find((c) => c.key === sort.key);
    return result.sort((a, b) => {
      const value = (r: CandidateResponse) => sort.key === "sent" ? r.questionnaire_submitted_at ?? "" : sort.key === "changed" ? lastAnswerAt(r) ?? "" : col?.get(r) ?? "";
      const av = value(a), bv = value(b);
      if (!av) return bv ? 1 : 0;
      if (!bv) return -1;
      return av.localeCompare(bv, "es", { numeric: true }) * (sort.asc ? 1 : -1);
    });
  }, [rows, search, status, from, to, sort]);

  async function download() {
    setDownloading(true);
    try { await downloadMatrixAsExcel(candidateResponseExportMatrix(filtered), { filename: "respuestas-candidatos", sheetName: "Respuestas" }); }
    catch { toast.error("No se ha podido descargar la tabla."); }
    finally { setDownloading(false); }
  }

  return <section className="min-w-0 max-w-full space-y-4">
    <div className="flex flex-wrap items-end gap-3">
      <Input className="w-full sm:w-64" aria-label="Buscar en respuestas" placeholder="Buscar candidato o respuesta…" value={search} onChange={(e) => setSearch(e.target.value)} />
      <Select value={status} onValueChange={setStatus}><SelectTrigger className="w-44" aria-label="Estado de respuestas"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="all">Todas las respuestas</SelectItem><SelectItem value="terminado">Enviadas</SelectItem><SelectItem value="empezado">Sin enviar</SelectItem></SelectContent></Select>
      <label className="text-xs text-muted-foreground">Desde<Input aria-label="Respuestas desde" type="date" value={from} onChange={(e) => setFrom(e.target.value)} /></label>
      <label className="text-xs text-muted-foreground">Hasta<Input aria-label="Respuestas hasta" type="date" value={to} onChange={(e) => setTo(e.target.value)} /></label>
    </div>
    <div className="flex flex-wrap items-center justify-between gap-3">
      <h2 className="font-display text-xl font-bold">Respuestas</h2>
      <div className="flex items-center gap-3">
        <span className="text-sm text-muted-foreground">{filtered.length} candidatos</span>
        <Button variant="outline" onClick={download} disabled={!filtered.length || downloading}><Download className="size-4" />{downloading ? "Descargando…" : "Descargar Excel"}</Button>
      </div>
    </div>
    <div className="max-h-[65dvh] overflow-auto border bg-card">
      <table className="w-full border-collapse text-sm" aria-label="Tabla de respuestas de candidatos">
        <thead className="sticky top-0 z-20 bg-muted"><tr>{RESPONSE_COLUMNS.map((c, i) => <th key={c.key} className={`min-w-64 border-b border-r px-3 py-3 text-left align-top ${i === 0 ? "sticky left-0 z-30 bg-muted" : ""}`}><Button variant="ghost" className="h-auto w-full justify-start whitespace-normal p-0 text-left" onClick={() => setSort({ key: c.key, asc: sort.key === c.key ? !sort.asc : true })}>{c.label}{sort.key === c.key && (sort.asc ? <ArrowUp className="size-4 shrink-0" /> : <ArrowDown className="size-4 shrink-0" />)}</Button></th>)}</tr></thead>
        <tbody>{filtered.map((r) => <tr key={r.id}>{RESPONSE_COLUMNS.map((c, i) => <td key={c.key} className={`border-b border-r p-3 align-top ${i === 0 ? "sticky left-0 z-10 bg-card" : ""}`}>{i === 0 ? <Button variant="link" className="h-auto whitespace-normal p-0 text-left" onClick={() => onOpen(r.id)}>{r.name}</Button> : <div className="max-h-48 min-w-56 max-w-80 overflow-auto whitespace-pre-wrap break-words">{c.get(r) || "—"}</div>}</td>)}</tr>)}{!filtered.length && <tr><td colSpan={RESPONSE_COLUMNS.length} className="p-6 text-muted-foreground">No hay respuestas para esta selección.</td></tr>}</tbody>
      </table>
    </div>
  </section>;
}