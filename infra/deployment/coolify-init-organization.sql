-- Initialize only the explicitly configured synthetic staging organization.
\set ON_ERROR_STOP on
\getenv organization_id PUBLIC_ORGANIZATION_ID
CREATE TEMP TABLE edp_staging_organization_input (
    id text NOT NULL CHECK (
        id ~* '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$'
    )
);
INSERT INTO edp_staging_organization_input (id) VALUES (:'organization_id');
INSERT INTO organizations (id, name, created_at)
SELECT id::uuid, 'EDP Synthetic Staging', CURRENT_TIMESTAMP
FROM edp_staging_organization_input
ON CONFLICT (id) DO NOTHING;
DROP TABLE edp_staging_organization_input;
