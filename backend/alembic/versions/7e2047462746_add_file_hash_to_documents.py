"""add file hash to documents

Revision ID: 7e2047462746
Revises: a26d3209f42a
Create Date: 2026-12-22 08:12:48.429504

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision: str = '7e2047462746'
down_revision: Union[str, Sequence[str], None] = 'a26d3209f42a'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None



def upgrade() -> None:
    op.add_column(
        'documents',
        sa.Column('file_hash', sa.String(length=64), nullable=True)
    )

    op.create_unique_constraint(
        'uq_documents_file_hash',
        'documents',
        ['file_hash']
    )


def downgrade() -> None:
    op.drop_constraint(
        'uq_documents_file_hash',
        'documents',
        type_='unique'
    )

    op.drop_column('documents', 'file_hash')
