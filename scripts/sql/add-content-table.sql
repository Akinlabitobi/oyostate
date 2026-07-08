-- Create Content table for website content management
CREATE TABLE IF NOT EXISTS "Content" (
  "id" TEXT NOT NULL PRIMARY KEY DEFAULT gen_random_uuid()::text,
  "section" TEXT NOT NULL,
  "key" TEXT NOT NULL,
  "type" TEXT NOT NULL,
  "title" TEXT,
  "value" TEXT NOT NULL,
  "imageUrl" TEXT,
  "metadata" TEXT,
  "order" INTEGER NOT NULL DEFAULT 0,
  "isActive" BOOLEAN NOT NULL DEFAULT true,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "Content_section_key_key" UNIQUE ("section", "key")
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS "Content_section_idx" ON "Content"("section");
CREATE INDEX IF NOT EXISTS "Content_isActive_idx" ON "Content"("isActive");

-- Insert initial leadership content
INSERT INTO "Content" ("id", "section", "key", "type", "title", "value", "imageUrl", "order") VALUES
(gen_random_uuid()::text, 'leadership', 'state_commander', 'profile', 'STATE COMMANDER', 'The State Commander is the highest-ranking officer of the Oyo State Command, providing strategic leadership and direction for all operations. He oversees all departments, ensures effective coordination between units, and represents the organization in state-level engagements and initiatives.', '/image/yeeken.jpg', 1),
(gen_random_uuid()::text, 'leadership', 'dmc_admin', 'profile', 'DMC Akinola Akinkunmi Joseph', 'DSC ADMIN AND LOGISTICS||Overseeing administrative operations and logistics management for Oyo State Command, ensuring efficient coordination and resource allocation across all units.', '/image/akinkunmi.jpg', 2),
(gen_random_uuid()::text, 'leadership', 'state_provost', 'profile', 'STATE PROVOST', 'The State Provost oversees the discipline and training of all members, ensuring adherence to the organization&apos;s code of conduct and operational standards. He coordinates training programs and maintains the integrity of the corps.', '/image/provost.jpg', 3),
(gen_random_uuid()::text, 'leadership', 'welfare_medical', 'profile', 'AMC SULAIMAN WALIU ABIODUN', 'AC WELFARE AND MEDICAL SERVICE||The Assistant Commandant Welfare and Medical Service is responsible for the health, well-being, and social welfare of all members. He oversees medical services, welfare programs, and ensures members receive necessary support and care.', '/image/medical.jpeg', 4),
(gen_random_uuid()::text, 'leadership', 'chief_of_staff', 'profile', 'DMC ( ENGR) OLASUPO SUNDAY PhD', 'Chief of Staff||The Chief of Staff to the State Commander serves as the principal advisor and coordinator of all administrative and operational activities. He manages the State Commander&apos;s office, ensures seamless communication across all departments, and oversees the implementation of strategic initiatives.', '/image/chief-of-staff.jpg', 5);
