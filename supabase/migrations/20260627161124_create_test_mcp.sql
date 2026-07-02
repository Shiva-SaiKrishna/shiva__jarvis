CREATE TABLE IF NOT EXISTS public.test_mcp (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Optional: Enable RLS (Row Level Security) if needed later
-- ALTER TABLE public.test_mcp ENABLE ROW LEVEL SECURITY;
