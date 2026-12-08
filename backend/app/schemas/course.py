from uuid import UUID
from pydantic import BaseModel, Field, ConfigDict, model_validator
from typing import Optional, List
from datetime import datetime

from app.schemas.file_attachment import FileAttachmentSummary
from app.schemas.course_category import CourseCategorySummary
from app.schemas.user import UserOut
from app.schemas.base_schema import BaseSchemaCreate


class CourseCreate(BaseSchemaCreate):
    model_config = ConfigDict(str_strip_whitespace=True)

    category_id: UUID = Field(...)
    title: str = Field(..., min_length=3, max_length=200)
    prerequisites: str = Field(..., min_length=1, max_length=300)
    short_description: str = Field(..., min_length=10, max_length=500)
    long_description: str = Field(..., min_length=20)
    has_certificate: bool = Field(False)
    is_active: bool = Field(True)


class CourseUpdate(BaseModel):
    model_config = ConfigDict(str_strip_whitespace=True)

    category_id: Optional[UUID] = None
    title: Optional[str] = Field(None, min_length=3, max_length=200)
    prerequisites: Optional[str] = Field(None, min_length=1, max_length=300)
    short_description: Optional[str] = Field(None, min_length=10, max_length=500)
    long_description: Optional[str] = Field(None, min_length=20)
    has_certificate: Optional[bool] = None
    deleted_image_ids: Optional[list[UUID]] = Field(default_factory=list)
    is_active: bool = Field(True)

    @model_validator(mode="after")
    def validate_update_data(self):
        for field in self.model_fields_set:
            if field == "deleted_image_ids": continue
            value = getattr(self, field)
            if value is None: raise ValueError(f"{field} cannot be null")
            if isinstance(value, str) and not value.strip(): raise ValueError(f"{field} cannot be an empty string")
        return self


class ToggleCourseActiveStatus(BaseModel):
    is_active: bool

class ToggleCourseDeleteStatus(BaseModel):
    is_deleted: bool


class CourseOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: UUID
    created_by: Optional[UUID]
    title: str
    prerequisites: str
    short_description: str
    long_description: str
    has_certificate: bool
    is_active: bool
    deleted_at: Optional[datetime] = None
    created_at: datetime
    updated_at: Optional[datetime] = None

    terms_count: int = 0
    questions_count: int = 0

    category: CourseCategorySummary
    # user: Optional[UserOut] = None
    files: list[FileAttachmentSummary] = Field(default_factory=list, validation_alias="file_attachments")
