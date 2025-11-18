-- Create bookings table
CREATE TABLE IF NOT EXISTS public.bookings (
  id BIGSERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  date TIMESTAMPTZ NOT NULL,
  status TEXT NOT NULL DEFAULT 'confirmed',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable Row Level Security (RLS)
ALTER TABLE public.bookings ENABLE ROW LEVEL SECURITY;

-- Create policy to allow all operations (you can modify this based on your needs)
CREATE POLICY "Allow all operations on bookings" ON public.bookings
FOR ALL USING (true);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS bookings_status_idx ON public.bookings(status);
CREATE INDEX IF NOT EXISTS bookings_date_idx ON public.bookings(date);
CREATE INDEX IF NOT EXISTS bookings_created_at_idx ON public.bookings(created_at);