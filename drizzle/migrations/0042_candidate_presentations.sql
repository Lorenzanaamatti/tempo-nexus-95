CREATE TABLE public.candidate_presentations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text,
  notes text,
  token text NOT NULL UNIQUE DEFAULT encode(extensions.gen_random_bytes(32), 'hex'),
  active boolean NOT NULL DEFAULT true,
  first_access_at timestamptz,
  last_access_at timestamptz,
  max_slide integer NOT NULL DEFAULT 0,
  visit_count integer NOT NULL DEFAULT 0,
  total_seconds integer NOT NULL DEFAULT 0,
  questionnaire_status text NOT NULL DEFAULT 'sin_empezar',
  created_by uuid DEFAULT auth.uid(),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.candidate_presentations TO authenticated;
GRANT ALL ON public.candidate_presentations TO service_role;
ALTER TABLE public.candidate_presentations ENABLE ROW LEVEL SECURITY;
CREATE POLICY "big c manage candidate presentations" ON public.candidate_presentations FOR ALL TO authenticated
  USING (public.current_user_is_big_c()) WITH CHECK (public.current_user_is_big_c());

CREATE TABLE public.candidate_presentation_visits (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  presentation_id uuid NOT NULL REFERENCES public.candidate_presentations(id) ON DELETE CASCADE,
  started_at timestamptz NOT NULL DEFAULT now(),
  last_seen_at timestamptz NOT NULL DEFAULT now(),
  max_slide integer NOT NULL DEFAULT 1,
  seconds integer NOT NULL DEFAULT 0
);
CREATE INDEX ON public.candidate_presentation_visits(presentation_id);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.candidate_presentation_visits TO authenticated;
GRANT ALL ON public.candidate_presentation_visits TO service_role;
ALTER TABLE public.candidate_presentation_visits ENABLE ROW LEVEL SECURITY;
CREATE POLICY "big c read candidate visits" ON public.candidate_presentation_visits FOR SELECT TO authenticated
  USING (public.current_user_is_big_c());