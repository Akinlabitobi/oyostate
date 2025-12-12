-- Add scope column to Event table with default value
-- Run this in Supabase SQL Editor

-- First check what the actual table name is
SELECT tablename FROM pg_tables WHERE tablename LIKE '%vent%';

-- Try adding to Event table (capitalized)
ALTER TABLE "Event" 
ADD COLUMN IF NOT EXISTS "scope" TEXT NOT NULL DEFAULT 'STATE';

-- Also try lowercase in case that's the actual table name
ALTER TABLE "event" 
ADD COLUMN IF NOT EXISTS "scope" TEXT NOT NULL DEFAULT 'STATE';

-- Add check constraint (for Event)
DO $$ 
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_constraint WHERE conname = 'Event_scope_check'
    ) THEN
        ALTER TABLE "Event"
        ADD CONSTRAINT "Event_scope_check" 
        CHECK ("scope" IN ('STATE', 'AREA', 'UNIT'));
    END IF;
EXCEPTION WHEN OTHERS THEN
    NULL;
END $$;

-- Add check constraint (for event)
DO $$ 
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_constraint WHERE conname = 'event_scope_check'
    ) THEN
        ALTER TABLE "event"
        ADD CONSTRAINT "event_scope_check" 
        CHECK ("scope" IN ('STATE', 'AREA', 'UNIT'));
    END IF;
EXCEPTION WHEN OTHERS THEN
    NULL;
END $$;

-- Create index
CREATE INDEX IF NOT EXISTS "Event_scope_idx" ON "Event"("scope");
CREATE INDEX IF NOT EXISTS "event_scope_idx" ON "event"("scope");

-- Verify the change
SELECT table_name, column_name, data_type, is_nullable, column_default 
FROM information_schema.columns 
WHERE (table_name = 'Event' OR table_name = 'event')
AND column_name = 'scope';
