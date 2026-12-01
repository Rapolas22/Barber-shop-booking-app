-- Runs once, the first time the database volume is created.
-- Creates a separate database for automated tests so they never touch dev data.
CREATE DATABASE barber_test OWNER barber;
