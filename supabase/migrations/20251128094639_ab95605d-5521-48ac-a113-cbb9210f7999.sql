-- Drop old GPS-based tables and create new steganography tables
DROP TABLE IF EXISTS public.unlock_attempts CASCADE;
DROP TABLE IF EXISTS public.secret_messages CASCADE;

-- Create encoded_messages table for steganography
CREATE TABLE public.encoded_messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL,
  title TEXT NOT NULL,
  message_type TEXT NOT NULL CHECK (message_type IN ('text', 'voice')),
  password_hash TEXT NOT NULL,
  original_image_url TEXT NOT NULL,
  encoded_image_url TEXT NOT NULL,
  has_voice BOOLEAN DEFAULT FALSE,
  voice_duration INTEGER,
  created_at TIMESTAMPTZ DEFAULT now(),
  downloaded_at TIMESTAMPTZ,
  times_decoded INTEGER DEFAULT 0
);

-- Create decode_attempts table
CREATE TABLE public.decode_attempts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL,
  image_url TEXT NOT NULL,
  was_successful BOOLEAN DEFAULT FALSE,
  attempted_at TIMESTAMPTZ DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.encoded_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.decode_attempts ENABLE ROW LEVEL SECURITY;

-- RLS Policies for encoded_messages
CREATE POLICY "Users can view own encoded messages"
  ON public.encoded_messages FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create encoded messages"
  ON public.encoded_messages FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own encoded messages"
  ON public.encoded_messages FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own encoded messages"
  ON public.encoded_messages FOR DELETE
  USING (auth.uid() = user_id);

-- RLS Policies for decode_attempts
CREATE POLICY "Users can view own decode attempts"
  ON public.decode_attempts FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create decode attempts"
  ON public.decode_attempts FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- Create storage bucket for encoded images
INSERT INTO storage.buckets (id, name, public)
VALUES ('encoded-images', 'encoded-images', true)
ON CONFLICT (id) DO NOTHING;

-- Storage policies for encoded images
CREATE POLICY "Users can upload encoded images"
  ON storage.objects FOR INSERT
  WITH CHECK (bucket_id = 'encoded-images' AND auth.uid()::text = (storage.foldername(name))[1]);

CREATE POLICY "Anyone can view encoded images"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'encoded-images');

CREATE POLICY "Users can update own encoded images"
  ON storage.objects FOR UPDATE
  USING (bucket_id = 'encoded-images' AND auth.uid()::text = (storage.foldername(name))[1]);

CREATE POLICY "Users can delete own encoded images"
  ON storage.objects FOR DELETE
  USING (bucket_id = 'encoded-images' AND auth.uid()::text = (storage.foldername(name))[1]);