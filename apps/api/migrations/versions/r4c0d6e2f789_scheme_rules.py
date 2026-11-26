"""Add opt-in structured scheme eligibility rules."""

import sqlalchemy as sa
from alembic import op
from sqlalchemy.dialects import postgresql

revision = "r4c0d6e2f789"
down_revision = "q3b9c5d1e678"
branch_labels = None
depends_on = None


def upgrade() -> None:
    op.add_column("knowledge_items", sa.Column("scheme_rules", postgresql.JSONB(), nullable=True))
    op.create_check_constraint(
        "knowledge_scheme_rules_kind",
        "knowledge_items",
        "scheme_rules IS NULL OR (kind = 'scheme' AND jsonb_typeof(scheme_rules) = 'object')",
    )


def downgrade() -> None:
    op.drop_constraint("knowledge_scheme_rules_kind", "knowledge_items", type_="check")
    op.drop_column("knowledge_items", "scheme_rules")
