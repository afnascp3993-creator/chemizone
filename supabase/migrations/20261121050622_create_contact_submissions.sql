/*
# Create contact submissions table

1. New Tables
- `contact_submissions` stores enquiries sent through the public Chemizone contact form.
- `id` is a generated UUID primary key.
- `name`, `company_name`, `email`, `phone`, `industry`, `subject`, and `message` store the fields entered by a visitor.
- `created_at` records when the enquiry was received.

2. Modified Tables
- None.

3. Security
- Row Level Security is enabled on `contact_submissions`.
- Anonymous and authenticated visitors may insert new enquiries.
- The public client cannot read, update, or delete submissions.
- Only the INSERT privilege is granted to the public-facing roles.

4. Important Notes
- This is a single-tenant contact channel and does not require sign-in.
- Operational access to submitted enquiries remains restricted to privileged server-side tooling.
*/

CREATE TABLE IF NOT EXISTS public.contact_submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  company_name text NOT NULL,
  email text NOT NULL,
  phone text NOT NULL,
  industry text NOT NULL,
  subject text NOT NULL,
  message text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.contact_submissions ENABLE ROW LEVEL SECURITY;

GRANT INSERT ON public.contact_submissions TO anon, authenticated;

DROP POLICY IF EXISTS "Public can submit contact enquiries" ON public.contact_submissions;
CREATE POLICY "Public can submit contact enquiries"
  ON public.contact_submissions
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

DROP POLICY IF EXISTS "Public cannot read contact enquiries" ON public.contact_submissions;
CREATE POLICY "Public cannot read contact enquiries"
  ON public.contact_submissions
  FOR SELECT
  TO anon, authenticated
  USING (false);

DROP POLICY IF EXISTS "Public cannot update contact enquiries" ON public.contact_submissions;
CREATE POLICY "Public cannot update contact enquiries"
  ON public.contact_submissions
  FOR UPDATE
  TO anon, authenticated
  USING (false)
  WITH CHECK (false);

DROP POLICY IF EXISTS "Public cannot delete contact enquiries" ON public.contact_submissions;
CREATE POLICY "Public cannot delete contact enquiries"
  ON public.contact_submissions
  FOR DELETE
  TO anon, authenticated
  USING (false);