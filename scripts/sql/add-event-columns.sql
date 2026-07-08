-- Add missing columns to Event table in Supabase

-- First, create the EventScope enum type if it doesn't exist
DO $$ BEGIN
    CREATE TYPE "EventScope" AS ENUM ('STATE', 'AREA', 'UNIT');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

-- Add the scope column with default value
ALTER TABLE "Event" 
ADD COLUMN IF NOT EXISTS "scope" "EventScope" DEFAULT 'STATE' NOT NULL;

-- Add the areaCommand column (nullable)
ALTER TABLE "Event" 
ADD COLUMN IF NOT EXISTS "areaCommand" TEXT;

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS "Event_scope_idx" ON "Event"("scope");
CREATE INDEX IF NOT EXISTS "Event_areaCommand_idx" ON "Event"("areaCommand");

-- Verify the changes
SELECT column_name, data_type, is_nullable, column_default
FROM information_schema.columns
WHERE table_name = 'Event'
AND column_name IN ('scope', 'areaCommand');
