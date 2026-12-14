ALTER TABLE public.composers DROP CONSTRAINT composers_bio_short_check;
ALTER TABLE public.composers ADD CONSTRAINT composers_bio_short_check CHECK (char_length(coalesce(bio_short, '')) <= 600);