# Coolify synthetic staging stack

This separate stack builds the checked-out repository, provisions its own PostgreSQL
and Redis volumes, migrates the database, and applies the existing database grants.
It is a staging starting point, not production acceptance. Route **only** `web` port
3000 through Coolify's HTTPS proxy; do not publish ports for the other services.
Use a separate Coolify resource and persistent volumes, with restricted operator
access. Verify backups and restores before retaining data.

Set these values in Coolify's secret/environment settings before deployment:

* `WEB_ORIGIN`: the exact HTTPS URL routed to `web`, without a trailing slash.
* `POSTGRES_PASSWORD`, `MIGRATION_DB_PASSWORD`, `API_DB_PASSWORD`, and
  `WORKER_DB_PASSWORD`: four different, freshly generated URL-safe hexadecimal
  passwords. Database role passwords are initialized only on a **new** database
  volume; changing these values later does not rotate existing database roles.
* `BFF_KEY`: a freshly generated server-only random value, at least 32 characters.
* `PUBLIC_ORGANIZATION_ID`: a freshly generated canonical UUID for the synthetic
  staging organization. After migrations the stack creates that organization if
  its ID is absent, without modifying any existing organization. Changing the ID
  creates another organization; it does not migrate data between organizations.
  A fresh database contains no scheme records or admin accounts.
* Optionally `SCHEME_AI_ENABLED=true`, `SCHEME_AI_OPENAI_MODEL`, and
  `SCHEME_AI_OPENAI_API_KEY`, configured directly as staging secrets after the
  organization and access are set up. Do not commit or expose the API key.

The stack deliberately keeps outbound email, contact enquiries and file uploads
disabled. Staging authentication delivery requires an approved SMTP configuration;
the development delivery backend is intentionally unavailable in staging. Creating
an admin, importing scheme data and enabling email require separate configuration.
The trusted `bootstrap-admin` CLI command creates a separate organization for the
new administrator; an operator must use its audited `grant-role` command with the
configured `PUBLIC_ORGANIZATION_ID` to give that administrator access to the
synthetic staging organization. Keep administrator credentials out of deployment
logs and use the documented interactive password prompt.
The stock staging runbook remains the authoritative production-like contract: this
source-building stack does not establish immutable image provenance, encrypted
database/Redis transport, backup policy, or the runbook's full acceptance evidence.

In Coolify set Base Directory to `/infra/deployment` and Docker Compose Location to
`/coolify.compose.yml`, so the build paths resolve from the Compose directory.
Verify that the installed Coolify version supports these build contexts,
long-form dependency conditions, one-shot migration/grant services, and routing
the selected service. Never print rendered Compose configuration containing secrets.
