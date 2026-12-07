import { createFileRoute } from "@tanstack/react-router";
import { EmptyState } from "@/components/list-states";

export const Route = createFileRoute("/_authenticated/_admin/paperwork/otros")({
  component: StubPage,
});

function StubPage() {
  return (
    <div className="mx-auto w-full min-w-0 max-w-[1400px] px-4 py-6 sm:px-6 sm:py-10">
      <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">PAPERWORK</p>
      <h1 className="mt-2 font-display text-4xl font-extrabold title-caps sm:text-5xl">Otros documentos contractuales</h1>
      <p className="mt-3 max-w-2xl text-sm text-muted-foreground">
        Documentos contractuales que no encajan en las categorías anteriores.
      </p>
      <div className="mt-10">
        <EmptyState title="Sin contenido" description="Todavía no hay registros en esta sección." />
      </div>
    </div>
  );
}
