FROM postgres:17-alpine
COPY infra/deployment/coolify-init-roles.sql /docker-entrypoint-initdb.d/10-roles.sql
COPY infra/deployment/database-roles.sql /opt/edp/database-roles.sql
COPY infra/deployment/coolify-init-organization.sql /opt/edp/coolify-init-organization.sql
