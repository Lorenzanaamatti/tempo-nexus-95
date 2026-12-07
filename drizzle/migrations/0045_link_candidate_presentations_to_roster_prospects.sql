ALTER TABLE public.candidate_presentations
  ADD COLUMN roster_prospect_id uuid NULL REFERENCES public.roster_prospects(id) ON DELETE SET NULL;

CREATE UNIQUE INDEX candidate_presentations_roster_prospect_unique
  ON public.candidate_presentations (roster_prospect_id)
  WHERE roster_prospect_id IS NOT NULL;

COMMENT ON COLUMN public.candidate_presentations.roster_prospect_id IS 'Ficha previa en Quiero fichar a; una presentación por prospect.';