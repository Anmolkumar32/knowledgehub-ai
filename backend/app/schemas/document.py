from enum import Enum

from pydantic import BaseModel, Field


class DocumentStatus(str, Enum):
    PENDING = "pending"
    PROCESSING = "processing"
    COMPLETED = "completed"
    FAILED = "failed"


class DocumentCreate(BaseModel):
    title: str = Field(min_length=1, max_length=255)
    description: str = Field(min_length=1)
    file_path: str | None = Field(default=None, max_length=500)


class DocumentUpdate(BaseModel):
    title: str | None = Field(default=None, min_length=1, max_length=255)
    description: str | None = Field(default=None, min_length=1)
    file_path: str | None = Field(default=None, max_length=500)
    status: DocumentStatus | None = None


class DocumentResponse(BaseModel):
    id: int
    title: str
    description: str
    file_path: str | None
    status: DocumentStatus
    content: str | None

    model_config = {"from_attributes": True}
