DROP POLICY IF EXISTS "fee_ranges read" ON public.fee_ranges;
CREATE POLICY "fee_ranges read" ON public.fee_ranges FOR SELECT TO authenticated USING (public.current_user_is_staff());