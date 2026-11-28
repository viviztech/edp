-- These values are read from the container environment, not command arguments.
-- This script only runs when the database volume is first initialized.
\set ON_ERROR_STOP on
\getenv migration_password MIGRATION_DB_PASSWORD
\getenv api_password API_DB_PASSWORD
\getenv worker_password WORKER_DB_PASSWORD
SELECT format('CREATE ROLE edp_migrator LOGIN NOINHERIT NOSUPERUSER NOCREATEDB NOCREATEROLE NOBYPASSRLS PASSWORD %L', :'migration_password') \gexec
SELECT format('CREATE ROLE edp_api LOGIN NOINHERIT NOSUPERUSER NOCREATEDB NOCREATEROLE NOBYPASSRLS PASSWORD %L', :'api_password') \gexec
SELECT format('CREATE ROLE edp_worker LOGIN NOINHERIT NOSUPERUSER NOCREATEDB NOCREATEROLE NOBYPASSRLS PASSWORD %L', :'worker_password') \gexec
ALTER SCHEMA public OWNER TO edp_migrator;
GRANT CONNECT ON DATABASE edp TO edp_migrator;
