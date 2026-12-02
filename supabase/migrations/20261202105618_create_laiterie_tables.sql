/*
# Create tables for the dairy processing company platform

1. Plain-English explanation
   This creates the storage for a website that presents a dairy processing
   company to farmers ("éleveurs"). Farmers can submit a request to have
   their raw milk or other products transformed, and can track it later
   with a reference code. Visitors can also send a contact message.

2. New Tables
   - `transformation_requests`
     - `id` (uuid, primary key)
     - `reference` (text, unique): short code like LT-XXXXXX given to the farmer to track the request
     - `full_name` (text): farmer name
     - `farm_name` (text, optional): name of the farm
     - `email` (text)
     - `phone` (text)
     - `product_type` (text): cow milk, goat milk, sheep milk, cheese, yogurt, other
     - `quantity_liters` (numeric): daily quantity to process
     - `transformation_type` (text): cheese, yogurt, butter, pasteurization, packaging, other
     - `message` (text): details from the farmer
     - `status` (text): "nouvelle", "en_revue", "acceptee", "en_cours", "terminee", "refusee"
     - `created_at` (timestamp)

   - `contact_messages`
     - `id` (uuid, primary key)
     - `name` (text), `email` (text), `message` (text)
     - `created_at` (timestamp)

3. Security
   - RLS enabled on both tables.
   - This is a public, no-auth website: anyone can submit a request or a
     contact message and track a request by its reference code. Policies
     target `anon, authenticated`.
   - Request tracking by reference is done with a SECURITY DEFINER function
     `track_request(ref)` so the anon role can only look up one row by exact
     reference, not list all requests.
   - Grants: INSERT on `transformation_requests` and `contact_messages` for
     anon + authenticated; EXECUTE on `track_request` for anon + authenticated.
     No blanket SELECT on `transformation_requests` (requests stay private).

4. Notes
   - Status is managed by the company staff out-of-band (admin side is not
     part of this public website). Farmers read status via `track_request`.
*/

CREATE TABLE IF NOT EXISTS transformation_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  reference text UNIQUE NOT NULL,
  full_name text NOT NULL,
  farm_name text,
  email text NOT NULL,
  phone text NOT NULL,
  product_type text NOT NULL,
  quantity_liters numeric NOT NULL CHECK (quantity_liters > 0),
  transformation_type text NOT NULL,
  message text,
  status text NOT NULL DEFAULT 'nouvelle',
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS contact_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  message text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE transformation_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;

GRANT INSERT ON transformation_requests TO anon, authenticated;
GRANT INSERT ON contact_messages TO anon, authenticated;

DROP POLICY IF EXISTS " Anyone can submit a transformation request" ON transformation_requests;
CREATE POLICY "Anyone can submit a transformation request"
ON transformation_requests FOR INSERT
TO anon, authenticated
WITH CHECK (true);

DROP POLICY IF EXISTS "Anyone can send a contact message" ON contact_messages;
CREATE POLICY "Anyone can send a contact message"
ON contact_messages FOR INSERT
TO anon, authenticated
WITH CHECK (true);

CREATE OR REPLACE FUNCTION track_request(p_reference text)
RETURNS TABLE (
  reference text,
  full_name text,
  farm_name text,
  email text,
  phone text,
  product_type text,
  quantity_liters numeric,
  transformation_type text,
  message text,
  status text,
  created_at timestamptz
)
LANGUAGE sql
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT reference, full_name, farm_name, email, phone, product_type,
         quantity_liters, transformation_type, message, status, created_at
  FROM transformation_requests
  WHERE lower(reference) = lower(p_reference)
  LIMIT 1;
$$;

REVOKE EXECUTE ON FUNCTION track_request(text) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION track_request(text) TO anon, authenticated;

CREATE INDEX IF NOT EXISTS idx_transformation_requests_reference
ON transformation_requests (lower(reference));