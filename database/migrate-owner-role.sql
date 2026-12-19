USE urumuri;
-- Run once on an existing URUMURI database. Back up the database first.
ALTER TABLE users MODIFY role ENUM('student','admin','owner') NOT NULL DEFAULT 'student';
ALTER TABLE users ADD COLUMN owner_slot TINYINT GENERATED ALWAYS AS (CASE WHEN role='owner' THEN 1 ELSE NULL END) STORED UNIQUE;
-- Do NOT promote an account manually. Create the first owner with: npm run owner:create
