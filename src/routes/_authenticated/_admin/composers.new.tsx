import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { slugify } from "@/lib/composers-api";
import { toast } from "sonner";

import { ROSTER_ROLE_LABELS, ROSTER_ROLES, type RosterRoleValue } from "@/lib/roster-roles";

type RosterRole = RosterRoleValue;
const ROLE_LABEL: Record<string, string> = ROSTER_ROLE_LABELS;
const ROLES = [...ROSTER_ROLES] as RosterRole[];

export const Route = createFileRoute("/_authenticated/_admin/composers/new")({
  component: NewComposerPage,
  validateSearch: (s: Record<string, unknown>): { role: RosterRole } => {
    const v = typeof s.role === "string" ? s.role : "composer";
    return { role: (ROLES.includes(v as RosterRole) ? v : "composer") as RosterRole };
  },
});

function NewComposerPage() {
  const navigate = useNavigate();
  const { role: initialRole } = Route.useSearch() as { role: RosterRole };
  const [fullName, setFullName] = useState("");
  const [role, setRole] = useState<RosterRole>(initialRole);
  const [professionalCategory, setProfessionalCategory] = useState("");
  const [ownerEmail, setOwnerEmail] = useState("");
  const [bioShort, setBioShort] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!fullName.trim()) return;
    if (role === "other" && !professionalCategory.trim()) {
      toast.error("Indica la categoría profesional");
      return;
    }
    setBusy(true);
    const { data: same } = await supabase
      .from("composers")
      .select("id, full_name, representation_status")
      .ilike("full_name", fullName.trim())
      .eq("roster_role", role)
      .limit(1)
      .maybeSingle();
    if (same) {
      setBusy(false);
      toast.info(`«${same.full_name}» ya tiene ficha con este perfil. Te la abro.`);
      navigate({ to: "/composers/$composerId", params: { composerId: same.id } });
      return;
    }
    let slug = slugify(fullName) || crypto.randomUUID().slice(0, 8);
    const { data: taken } = await supabase.from("composers").select("id").eq("slug", slug).maybeSingle();
    if (taken) slug = `${slug}-${crypto.randomUUID().slice(0, 6)}`;
    const insertWith = (sl: string) => supabase
      .from("composers")
      .insert({
        full_name: fullName.trim(),
        slug: sl,
        roster_role: role,
        role_subtype: role === "other" ? professionalCategory.trim() : null,
        owner_email: ownerEmail.trim() || null,
        bio_short: bioShort.trim() || null,
      })
      .select("id")
      .single();
    let { data, error } = await insertWith(slug);
    for (let i = 0; i < 3 && error && (error.code === "23505" || /slug/i.test(error.message)); i++) {
      ({ data, error } = await insertWith(`${slugify(fullName) || "ficha"}-${crypto.randomUUID().slice(0, 6)}`));
    }
    setBusy(false);
    if (error) {
      toast.error(error.message);
      return;
    }
    toast.success("Ficha creada");
    navigate({ to: "/composers/$composerId", params: { composerId: data!.id } });
  }

  return (
    <div className="mx-auto max-w-2xl px-6 py-10">
      <p className="smallcaps text-muted-foreground">
        <Link to="/composers" search={{ role: initialRole }} className="hover:text-foreground">Roster</Link> · Nueva ficha
      </p>
      <h1 className="mt-2 font-display text-4xl title-caps">Añadir {ROLE_LABEL[role].toLowerCase()}</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        Empieza con lo mínimo. Podrás completar bio, demos, filmografía y premios después.
      </p>

      <form onSubmit={submit} className="mt-8 space-y-5">
        <div className="space-y-2">
          <Label htmlFor="fullName">Nombre completo *</Label>
          <Input id="fullName" value={fullName} onChange={(e) => setFullName(e.target.value)} required maxLength={120} />
        </div>
        <div className="space-y-2">
          <Label>Rol en el roster *</Label>
          <Select value={role} onValueChange={(v) => {
            const nextRole = v as RosterRole;
            setRole(nextRole);
            if (nextRole !== "other") setProfessionalCategory("");
          }}>
            <SelectTrigger><SelectValue /></SelectTrigger>
            <SelectContent>
              {ROLES.map((r) => <SelectItem key={r} value={r}>{ROLE_LABEL[r]}</SelectItem>)}
            </SelectContent>
          </Select>
        </div>
        {role === "other" && (
          <div className="space-y-2">
            <Label htmlFor="professionalCategory">Categoría profesional *</Label>
            <Input
              id="professionalCategory"
              value={professionalCategory}
              onChange={(e) => setProfessionalCategory(e.target.value)}
              placeholder="Ej. agente, representante, abogado musical…"
              required
              maxLength={120}
              autoFocus
            />
          </div>
        )}
        <div className="space-y-2">
          <Label htmlFor="ownerEmail">Email (opcional)</Label>
          <Input id="ownerEmail" type="email" value={ownerEmail} onChange={(e) => setOwnerEmail(e.target.value)} placeholder="Para vincular su acceso al iniciar sesión" maxLength={255} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="bioShort">Bio breve (opcional, hasta 600 caracteres)</Label>
          <Textarea id="bioShort" value={bioShort} onChange={(e) => setBioShort(e.target.value)} maxLength={600} rows={4} />
        </div>
        <div className="flex gap-3 pt-4">
          <Button type="submit" disabled={busy}>{busy ? "Creando…" : "Crear ficha"}</Button>
          <Button asChild type="button" variant="ghost"><Link to="/composers" search={{ role: initialRole }}>Cancelar</Link></Button>
        </div>
      </form>
    </div>
  );
}