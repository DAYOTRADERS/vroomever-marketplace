ALTER TABLE public.products
  ADD COLUMN IF NOT EXISTS gender text;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1
    FROM pg_constraint
    WHERE conname = 'products_gender_allowed'
      AND conrelid = 'public.products'::regclass
  ) THEN
    ALTER TABLE public.products
      ADD CONSTRAINT products_gender_allowed
      CHECK (gender IS NULL OR gender IN ('Men', 'Women'));
  END IF;
END $$;
