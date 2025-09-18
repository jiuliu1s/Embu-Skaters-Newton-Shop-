-- Create storage bucket for product images
INSERT INTO storage.buckets (id, name, public) VALUES ('product-images', 'product-images', true);

-- Enable Row Level Security on products table
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;

-- Create RLS policies for products table
CREATE POLICY "Allow public read access on products" 
ON public.products 
FOR SELECT 
USING (true);

CREATE POLICY "Allow authenticated users to add products" 
ON public.products 
FOR INSERT 
TO authenticated 
WITH CHECK (true);

CREATE POLICY "Allow authenticated users to update products" 
ON public.products 
FOR UPDATE 
TO authenticated 
USING (true) 
WITH CHECK (true);

CREATE POLICY "Allow authenticated users to delete products" 
ON public.products 
FOR DELETE 
TO authenticated 
USING (true);

-- Create storage policies for product images
CREATE POLICY "Allow public read access to product images" 
ON storage.objects 
FOR SELECT 
USING (bucket_id = 'product-images');

CREATE POLICY "Allow authenticated users to upload product images" 
ON storage.objects 
FOR INSERT 
TO authenticated 
WITH CHECK (bucket_id = 'product-images');

CREATE POLICY "Allow authenticated users to update product images" 
ON storage.objects 
FOR UPDATE 
TO authenticated 
USING (bucket_id = 'product-images') 
WITH CHECK (bucket_id = 'product-images');

CREATE POLICY "Allow authenticated users to delete product images" 
ON storage.objects 
FOR DELETE 
TO authenticated 
USING (bucket_id = 'product-images');

-- Enable realtime for products table
ALTER PUBLICATION supabase_realtime ADD TABLE public.products;