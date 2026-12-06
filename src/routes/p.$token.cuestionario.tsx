import { createFileRoute, Link } from "@tanstack/react-router";
import { markQuestionnaireOpened } from "@/lib/candidate-presentation.functions";
import { BRAND, Unavailable, Wordmark } from "@/components/candidate/brand";

export const Route = createFileRoute("/p/$token/cuestionario")({
  loader: async ({ params }) => {
    if (!/^[a-f0-9]{64}$/.test(params.token)) return { available: false };
    return markQuestionnaireOpened({ data: { token: params.token } });
  },
  head: () => ({ meta: [{ title: "Cuestionario · interesante compañía." }, { name: "robots", content: "noindex, nofollow" }] }),
  component: Page,
  errorComponent: () => <Unavailable />,
  notFoundComponent: () => <Unavailable />,
});

function Page() {
  const data = Route.useLoaderData();
  const { token } = Route.useParams();
  if (!data.available) return <Unavailable />;
  return (
    <main className="flex min-h-dvh flex-col px-7 py-7 sm:px-14 sm:py-10" style={{ background: BRAND.ink, color: BRAND.paper }}>
      <Wordmark className="text-[8.6vw] sm:text-5xl" />
      <div className="mx-auto flex w-full max-w-[680px] flex-1 flex-col justify-center">
        <h1 className="font-display text-[2.6rem] font-extrabold tracking-[-0.03em] sm:text-6xl">
          Cuestionario<span style={{ color: BRAND.red }}>.</span>
        </h1>
      </div>
      <Link to="/p/$token" params={{ token }} search={{ s: 7 }} className="font-mono text-xs tracking-[0.12em]">← Volver</Link>
    </main>
  );
}
