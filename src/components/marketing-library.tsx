import { useQuery, useQueryClient } from "@tanstack/react-query";
import { EmptyState } from "@/components/list-states";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { Plus, Trash2, Upload, Download, FileIcon, LayoutGrid, List as ListIcon, FolderOpen, Eye, ExternalLink } from "lucide-react";
import { uploadMarketingAsset, signMarketingAsset, deleteMarketingAsset } from "@/lib/marketing-upload";
import { cn } from "@/lib/utils";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";

export type LibraryCategory = { key: string; label: string };

type Asset = {
  id: string;
  title: string;
  kind: string | null;
  section: string;
  category: string | null;
  storage_path: string | null;
  external_url: string | null;
  notes: string | null;
  position: number;
};
type AssetFile = { id: string; asset_id: string; storage_path: string; filename: string | null; notes: string | null; position: number; created_at: string };
type ViewMode = "collections" | "grid" | "list";

/**
 * Generic marketing asset library: one section (identidad, ventas, comunicacion,
 * templates) split into category tabs. All data lives in brand_assets /
 * brand_asset_files, filtered by section + category.
 */
export function MarketingLibrary({
  section,
  categories,
  eyebrow,
  title,
  description,
  allowCustomCategories = false,
}: {
  section: string;
  categories: LibraryCategory[];
  eyebrow: string;
  title: string;
  description: string;
  allowCustomCategories?: boolean;
}) {
  const qc = useQueryClient();
  const [category, setCategory] = useState(categories[0]?.key ?? "general");
  const [view, setView] = useState<ViewMode>("collections");
  const [query, setQuery] = useState("");

  const assetsQ = useQuery({
    queryKey: ["marketing-library", section],
    queryFn: async () => {
      const { data, error } = await (supabase as any)
        .from("brand_assets")
        .select("*")
        .eq("section", section)
        .order("position");
      if (error) throw error;
      return (data ?? []) as Asset[];
    },
  });

  const assets = (assetsQ.data ?? []).filter((a) => (a.category ?? categories[0]?.key) === category);
  // Categorías extra creadas por el usuario (existen en datos pero no en el catálogo base)
  const extraCategories: LibraryCategory[] = [];
  for (const a of assetsQ.data ?? []) {
    const key = a.category ?? "";
    if (!key) continue;
    if (categories.some((c) => c.key === key)) continue;
    if (extraCategories.some((c) => c.key === key)) continue;
    extraCategories.push({ key, label: key });
  }
  const allCategories = [...categories, ...extraCategories];
  const counts = new Map<string, number>();
  for (const a of assetsQ.data ?? []) {
    const key = a.category ?? categories[0]?.key ?? "general";
    counts.set(key, (counts.get(key) ?? 0) + 1);
  }

  const filesQ = useQuery({
    queryKey: ["marketing-library-files", section, category],
    enabled: view !== "collections",
    queryFn: async () => {
      const ids = assets.map((a) => a.id);
      if (!ids.length) return [] as (AssetFile & { asset_title?: string | null })[];
      const { data, error } = await (supabase as any)
        .from("brand_asset_files")
        .select("*, brand_assets!inner(title)")
        .in("asset_id", ids)
        .order("created_at", { ascending: false });
      if (error) throw error;
      return ((data ?? []) as any[]).map((r) => ({ ...r, asset_title: r.brand_assets?.title ?? null }));
    },
  });

  const filteredFiles = (filesQ.data ?? []).filter((f) => {
    if (!query.trim()) return true;
    const q = query.toLowerCase();
    return (f.filename ?? "").toLowerCase().includes(q) || (f.asset_title ?? "").toLowerCase().includes(q);
  });

  async function addAsset() {
    const label = categories.find((c) => c.key === category)?.label ?? "recurso";
    const t = prompt(`Nombre del recurso en ${label}:`);
    if (!t?.trim()) return;
    const max = (assetsQ.data ?? []).reduce((m, a) => Math.max(m, a.position), -1);
    const { error } = await (supabase as any)
      .from("brand_assets")
      .insert({ title: t.trim(), position: max + 1, section, category });
    if (error) return toast.error(error.message);
    qc.invalidateQueries({ queryKey: ["marketing-library", section] });
  }

  function addCategory() {
    const name = prompt("Nombre de la nueva categoría:");
    if (!name?.trim()) return;
    setCategory(name.trim());
  }

  return (
    <div className="mx-auto w-full min-w-0 max-w-[1700px] px-4 py-6 sm:px-6 sm:py-10">
      <div className="mb-6 border-b border-border pb-6">
        <p className="smallcaps text-muted-foreground">{eyebrow}</p>
        <h1 className="mt-1 font-display text-4xl title-caps sm:text-5xl">{title}</h1>
        <p className="mt-2 max-w-2xl text-sm text-muted-foreground">{description}</p>
      </div>

      <div className="mb-5 flex flex-wrap gap-1.5">
        {allCategories.map((c) => (
          <button
            key={c.key}
            type="button"
            onClick={() => setCategory(c.key)}
            className={cn(
              "rounded-sm border px-3 py-1 text-xs transition",
              category === c.key
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border opacity-70 hover:opacity-100",
            )}
          >
            {c.label}
            <span className="ml-1.5 opacity-70">{counts.get(c.key) ?? 0}</span>
          </button>
        ))}
        {allowCustomCategories && (
          <button
            type="button"
            onClick={addCategory}
            className="rounded-sm border border-dashed border-border px-3 py-1 text-xs opacity-70 transition hover:opacity-100"
          >
            + Nueva categoría
          </button>
        )}
      </div>

      <section>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-display text-2xl">{allCategories.find((c) => c.key === category)?.label ?? category}</h2>
          <div className="flex min-w-0 flex-wrap items-center gap-2">
            <div className="inline-flex max-w-full overflow-x-auto rounded-sm border border-border">
              <ViewBtn active={view === "collections"} onClick={() => setView("collections")} icon={<FolderOpen className="h-3.5 w-3.5" />} label="Colecciones" />
              <ViewBtn active={view === "grid"} onClick={() => setView("grid")} icon={<LayoutGrid className="h-3.5 w-3.5" />} label="Cuadrícula" />
              <ViewBtn active={view === "list"} onClick={() => setView("list")} icon={<ListIcon className="h-3.5 w-3.5" />} label="Lista" />
            </div>
            <Button size="sm" onClick={addAsset}><Plus className="mr-1 h-4 w-4" /> Nuevo recurso</Button>
          </div>
        </div>

        {view !== "collections" && (
          <div className="mb-3 flex items-center justify-between gap-2">
            <Input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Buscar archivo o colección…" className="h-8 w-full min-w-0 text-sm sm:max-w-sm" />
            <span className="text-xs text-muted-foreground">{filteredFiles.length} archivo(s)</span>
          </div>
        )}

        {view === "collections" ? (
          !assets.length ? (
            <p className="rounded-sm border border-dashed border-border p-8 text-center text-sm text-muted-foreground">
              Aún no hay recursos en esta categoría. Crea uno y sube tantos archivos como necesites.
            </p>
          ) : (
            <ul className="grid grid-cols-1 gap-3 md:grid-cols-2">
              {assets.map((a) => <AssetCard key={a.id} item={a} section={section} />)}
            </ul>
          )
        ) : view === "grid" ? (
          <FilesGrid files={filteredFiles} onChanged={() => qc.invalidateQueries({ queryKey: ["marketing-library-files", section, category] })} />
        ) : (
          <FilesList files={filteredFiles} onChanged={() => qc.invalidateQueries({ queryKey: ["marketing-library-files", section, category] })} />
        )}
      </section>
    </div>
  );
}

function ViewBtn({ active, onClick, icon, label }: { active: boolean; onClick: () => void; icon: React.ReactNode; label: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn("inline-flex items-center gap-1 px-2.5 py-1 text-xs transition-colors", active ? "bg-primary text-primary-foreground" : "bg-transparent hover:bg-muted")}
    >
      {icon}
      {label}
    </button>
  );
}

async function deleteFileRow(f: AssetFile) {
  if (!confirm(`¿Eliminar "${f.filename ?? "archivo"}"?`)) return false;
  await deleteMarketingAsset(f.storage_path).catch(() => {});
  const { error } = await (supabase as any).from("brand_asset_files").delete().eq("id", f.id);
  if (error) { toast.error(error.message); return false; }
  return true;
}

function FilesGrid({ files, onChanged }: { files: (AssetFile & { asset_title?: string | null })[]; onChanged: () => void }) {
  const [preview, setPreview] = useState<AssetFile | null>(null);
  if (!files.length) return <EmptyState icon={FolderOpen} title="Sin archivos" description="Sube el primer recurso a esta categoría para tenerlo disponible para todo el equipo." />;
  return (
    <>
    <ul className="grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6">
      {files.map((f) => (
        <li key={f.id} className="group relative overflow-hidden rounded-sm border border-border bg-card/50">
          <button type="button" onClick={() => setPreview(f)} className="block aspect-square w-full" title={`Previsualizar ${f.filename ?? "archivo"}`}>
            <FileThumb file={f} />
          </button>
          <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-background/85 px-1 py-0.5">
            <div className="truncate text-[10px]">{f.filename ?? f.storage_path.split("/").pop()}</div>
            {f.asset_title && <div className="truncate text-[9px] text-muted-foreground">{f.asset_title}</div>}
          </div>
          <div className="absolute right-1 top-1 flex gap-1 opacity-0 transition-opacity group-hover:opacity-100">
            <Button size="icon" variant="secondary" className="h-6 w-6" onClick={() => setPreview(f)} title="Previsualizar"><Eye className="h-3 w-3" /></Button>
            <Button size="icon" variant="secondary" className="h-6 w-6 text-destructive hover:text-destructive" onClick={async () => { if (await deleteFileRow(f)) onChanged(); }}><Trash2 className="h-3 w-3" /></Button>
          </div>
        </li>
      ))}
    </ul>
    <FilePreviewDialog file={preview} onClose={() => setPreview(null)} />
    </>
  );
}

function FilesList({ files, onChanged }: { files: (AssetFile & { asset_title?: string | null })[]; onChanged: () => void }) {
  const [preview, setPreview] = useState<AssetFile | null>(null);
  if (!files.length) return <EmptyState icon={FolderOpen} title="Sin archivos" description="Sube el primer recurso a esta categoría para tenerlo disponible para todo el equipo." />;
  return (
    <>
    <ul className="divide-y divide-border rounded-sm border border-border">
      {files.map((f) => (
        <li key={f.id} className="flex items-center gap-3 px-3 py-2 hover:bg-muted/40">
          <div className="h-10 w-10 shrink-0 overflow-hidden rounded-sm border border-border"><FileThumb file={f} /></div>
          <button type="button" onClick={() => setPreview(f)} className="min-w-0 flex-1 text-left">
            <div className="truncate text-sm">{f.asset_title ?? "—"}</div>
            <div className="truncate text-xs text-muted-foreground">{f.filename ?? f.storage_path.split("/").pop()}</div>
          </button>
          <span className="hidden shrink-0 text-xs text-muted-foreground sm:inline">{new Date(f.created_at).toLocaleDateString()}</span>
          <Button size="icon" variant="ghost" className="h-8 w-8" onClick={() => setPreview(f)} title="Previsualizar"><Eye className="h-4 w-4" /></Button>
          <Button size="icon" variant="ghost" className="h-8 w-8 text-destructive hover:text-destructive" onClick={async () => { if (await deleteFileRow(f)) onChanged(); }}><Trash2 className="h-4 w-4" /></Button>
        </li>
      ))}
    </ul>
    <FilePreviewDialog file={preview} onClose={() => setPreview(null)} />
    </>
  );
}

const NON_IMAGE_EXT = /\.(pdf|zip|rar|7z|tar|gz|docx?|xlsx?|pptx?|txt|csv|json|xml|mp3|wav|mp4|mov|webm|ttf|otf|woff2?)$/i;

function FileThumb({ file }: { file: AssetFile }) {
  const [url, setUrl] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);
  const name = file.filename ?? file.storage_path;
  const definitelyNotImage = NON_IMAGE_EXT.test(name);
  useEffect(() => {
    let cancelled = false;
    if (definitelyNotImage) return;
    signMarketingAsset(file.storage_path).then((u) => { if (!cancelled) setUrl(u); });
    return () => { cancelled = true; };
  }, [file.storage_path, definitelyNotImage]);
  if (!definitelyNotImage && url && !failed) {
    return (
      <div className="h-full w-full bg-[repeating-conic-gradient(hsl(var(--muted))_0%_25%,transparent_0%_50%)] bg-[length:16px_16px]">
        <img src={url} alt={file.filename ?? ""} className="h-full w-full object-contain" loading="lazy" onError={() => setFailed(true)} />
      </div>
    );
  }
  return <div className="flex h-full w-full items-center justify-center bg-muted text-muted-foreground"><FileIcon className="h-6 w-6" /></div>;
}

function AssetCard({ item, section }: { item: Asset; section: string }) {
  const qc = useQueryClient();
  const [a, setA] = useState(item);
  const [uploading, setUploading] = useState(false);
  const [preview, setPreview] = useState<AssetFile | null>(null);
  useEffect(() => setA(item), [item]);

  const filesQ = useQuery({
    queryKey: ["brand-asset-files", item.id],
    queryFn: async () => {
      const { data, error } = await (supabase as any)
        .from("brand_asset_files").select("*").eq("asset_id", item.id).order("position").order("created_at");
      if (error) throw error;
      return (data ?? []) as AssetFile[];
    },
  });

  async function save() {
    const { error } = await (supabase as any).from("brand_assets")
      .update({ title: a.title, kind: a.kind, external_url: a.external_url, notes: a.notes }).eq("id", a.id);
    if (error) return toast.error(error.message);
    toast.success("Guardado");
    qc.invalidateQueries({ queryKey: ["marketing-library", section] });
  }
  async function remove() {
    if (!confirm("¿Eliminar este recurso?")) return;
    for (const f of filesQ.data ?? []) await deleteMarketingAsset(f.storage_path).catch(() => {});
    if (a.storage_path) await deleteMarketingAsset(a.storage_path).catch(() => {});
    const { error } = await (supabase as any).from("brand_assets").delete().eq("id", a.id);
    if (error) return toast.error(error.message);
    qc.invalidateQueries({ queryKey: ["marketing-library", section] });
  }
  async function onFiles(files: FileList) {
    setUploading(true);
    try {
      const base = (filesQ.data ?? []).length;
      const rows: Array<Partial<AssetFile>> = [];
      let i = 0;
      for (const file of Array.from(files)) {
        const path = await uploadMarketingAsset("brand", file);
        rows.push({ asset_id: a.id, storage_path: path, filename: file.name, position: base + i });
        i++;
      }
      if (rows.length) {
        const { error } = await (supabase as any).from("brand_asset_files").insert(rows);
        if (error) throw error;
      }
      toast.success(rows.length > 1 ? `${rows.length} archivos subidos` : "Archivo subido");
      qc.invalidateQueries({ queryKey: ["brand-asset-files", a.id] });
    } catch (e: any) { toast.error(e.message ?? "Error"); }
    finally { setUploading(false); }
  }
  async function removeFile(f: AssetFile) {
    if (!confirm("¿Eliminar este archivo?")) return;
    await deleteMarketingAsset(f.storage_path).catch(() => {});
    const { error } = await (supabase as any).from("brand_asset_files").delete().eq("id", f.id);
    if (error) return toast.error(error.message);
    qc.invalidateQueries({ queryKey: ["brand-asset-files", a.id] });
  }

  return (
    <li className="glass-panel rounded-sm border border-border p-4">
      <Input value={a.title} onChange={(e) => setA({ ...a, title: e.target.value })} className="mb-2 font-display" />
      <Input value={a.kind ?? ""} onChange={(e) => setA({ ...a, kind: e.target.value || null })} placeholder="Tipo / etiqueta" className="mb-2 text-sm" />
      <Input value={a.external_url ?? ""} onChange={(e) => setA({ ...a, external_url: e.target.value || null })} placeholder="URL externa (opcional)" className="mb-2 text-sm" />
      <Textarea rows={2} value={a.notes ?? ""} onChange={(e) => setA({ ...a, notes: e.target.value || null })} placeholder="Notas de uso" />
      {(filesQ.data?.length ?? 0) > 0 && (
        <ul className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-4">
          {filesQ.data!.map((f) => (
            <li key={f.id} className="group relative overflow-hidden rounded-sm border border-border">
              <button type="button" onClick={() => setPreview(f)} className="block aspect-square w-full" title={`Previsualizar ${f.filename ?? "archivo"}`}>
                <FileThumb file={f} />
              </button>
              <div className="pointer-events-none absolute inset-x-0 bottom-0 truncate bg-background/80 px-1 py-0.5 text-[10px]">
                {f.filename ?? f.storage_path.split("/").pop()}
              </div>
              <div className="absolute right-1 top-1 flex gap-1 opacity-0 transition-opacity group-hover:opacity-100">
                <Button size="icon" variant="secondary" className="h-6 w-6" onClick={() => setPreview(f)} title="Previsualizar"><Eye className="h-3 w-3" /></Button>
                <Button size="icon" variant="secondary" className="h-6 w-6 text-destructive hover:text-destructive" onClick={() => removeFile(f)}><Trash2 className="h-3 w-3" /></Button>
              </div>
            </li>
          ))}
        </ul>
      )}
      <div className="mt-2 flex flex-wrap items-center gap-2">
        <label className="inline-flex cursor-pointer items-center gap-1 text-xs text-primary hover:underline">
          <Upload className="h-3 w-3" /> {uploading ? "Subiendo…" : "Añadir archivos"}
          <input type="file" multiple className="hidden" disabled={uploading}
            onChange={(e) => { const fs = e.target.files; if (fs && fs.length) { onFiles(fs); e.target.value = ""; } }} />
        </label>
        <Button size="sm" className="ml-auto" onClick={save}>Guardar</Button>
        <Button size="sm" variant="ghost" onClick={remove} className="text-destructive hover:text-destructive"><Trash2 className="h-3 w-3" /></Button>
      </div>
      <FilePreviewDialog file={preview} onClose={() => setPreview(null)} />
    </li>
  );
}

function FilePreviewDialog({ file, onClose }: { file: AssetFile | null; onClose: () => void }) {
  const [url, setUrl] = useState<string | null>(null);
  const [text, setText] = useState<string | null>(null);
  const [sheet, setSheet] = useState<string[][] | null>(null);
  const [size, setSize] = useState<number | null>(null);
  useEffect(() => {
    let active = true;
    setUrl(null); setText(null); setSheet(null); setSize(null);
    if (!file) return;
    signMarketingAsset(file.storage_path).then(async (signed) => {
      if (!active || !signed) return;
      setUrl(signed);
      const name = (file.filename ?? file.storage_path).toLowerCase();
      try {
        const response = await fetch(signed);
        const blob = await response.blob();
        if (!active) return;
        setSize(blob.size);
        if (/\.(txt|csv|json|xml|md)$/i.test(name)) setText(await blob.text());
        if (/\.(xlsx|xls)$/i.test(name)) {
          const XLSX = await import("xlsx");
          const wb = XLSX.read(await blob.arrayBuffer(), { type: "array" });
          const first = wb.SheetNames[0];
          if (first) setSheet(XLSX.utils.sheet_to_json<string[]>(wb.Sheets[first], { header: 1, defval: "" }).slice(0, 100));
        }
      } catch { /* metadata preview remains available */ }
    });
    return () => { active = false; };
  }, [file]);
  if (!file) return null;
  const name = file.filename ?? file.storage_path.split("/").pop() ?? "Archivo";
  const lower = name.toLowerCase();
  const image = /\.(png|jpe?g|gif|webp|svg)$/i.test(lower);
  const pdf = /\.pdf$/i.test(lower);
  const video = /\.(mp4|mov|webm)$/i.test(lower);
  const audio = /\.(mp3|wav|m4a|ogg)$/i.test(lower);
  const office = /\.(docx?|pptx?)$/i.test(lower);
  return <Dialog open onOpenChange={(v) => { if (!v) onClose(); }}><DialogContent className="max-h-[92vh] max-w-5xl overflow-y-auto"><DialogHeader><DialogTitle>{name}</DialogTitle></DialogHeader>
    <div className="min-h-[420px] overflow-auto rounded-sm border border-border bg-muted/20">
      {!url ? <div className="grid h-[420px] place-items-center text-muted-foreground">Preparando previsualización…</div>
      : image ? <img src={url} alt={name} className="mx-auto max-h-[70vh] w-auto object-contain"/>
      : pdf ? <iframe title={name} src={url} className="h-[70vh] w-full"/>
      : video ? <video src={url} controls className="mx-auto max-h-[70vh] w-full"/>
      : audio ? <div className="grid h-[420px] place-items-center"><audio src={url} controls className="w-4/5"/></div>
      : text != null ? <pre className="whitespace-pre-wrap p-5 text-sm">{text}</pre>
      : sheet ? <table className="w-full text-sm"><tbody>{sheet.map((row,i)=><tr key={i} className="border-b border-border">{row.map((cell,j)=><td key={j} className="whitespace-nowrap px-3 py-2">{cell}</td>)}</tr>)}</tbody></table>
      : office ? <iframe title={name} src={`https://view.officeapps.live.com/op/embed.aspx?src=${encodeURIComponent(url)}`} className="h-[70vh] w-full"/>
      : <div className="grid h-[420px] place-items-center p-8 text-center"><div><FileIcon className="mx-auto mb-3 h-12 w-12 text-primary"/><p className="font-display text-xl">Vista previa del archivo</p><p className="mt-2 text-muted-foreground">{name}<br/>{size != null ? `${(size / 1024).toLocaleString("es-ES", { maximumFractionDigits: 1 })} KB` : "Tamaño pendiente"}</p></div></div>}
    </div>
    <div className="flex justify-between gap-3"><p className="text-sm text-muted-foreground">{file.notes ?? "Revisa el contenido antes de descargarlo."}</p>{url&&<Button asChild><a href={url} download={name}><Download className="mr-1 h-4 w-4"/>Descargar</a></Button>}</div>
    {url&&<a href={url} target="_blank" rel="noreferrer" className="inline-flex items-center text-xs text-muted-foreground hover:text-foreground">Abrir en otra pestaña <ExternalLink className="ml-1 h-3 w-3"/></a>}
  </DialogContent></Dialog>;
}
