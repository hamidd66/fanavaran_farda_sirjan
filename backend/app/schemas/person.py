from uuid import UUID
from datetime import datetime, date
from typing import Optional
from pydantic import BaseModel, Field, ConfigDict, model_validator, AliasPath, computed_field
from app.enums.user import ReferralSources
from app.enums.person import Gender, EducationLevel

from app.schemas.student_profile import StudentProfileOut
from app.schemas.staff_profile import StaffProfileOut
from app.schemas.base_schema import BaseSchemaCreate

NULLABLE_FIELDS = {
    "admin_note",
    "bio",
    "field_of_study"
}

class PersonSelfCreate(BaseSchemaCreate):
    model_config = ConfigDict(str_strip_whitespace=True)

    first_name: str = Field(..., min_length=2, max_length=100)
    last_name: str = Field(..., min_length=2, max_length=100)
    father_name: str = Field(..., min_length=3, max_length=80)
    birth_date: date = Field(...)
    gender: Gender
    address: str = Field(..., min_length=3, max_length=300)
    bio: Optional[str] = None
    field_of_study: Optional[str] = Field(None, max_length=255)
    education_level: EducationLevel
    referral_source: ReferralSources

class PersonAdminCreate(PersonSelfCreate):
    admin_note: Optional[str] = None


class PersonUpdate(BaseModel):
    model_config = ConfigDict(str_strip_whitespace=True)

    first_name: Optional[str] = Field(None, min_length=2, max_length=100)
    last_name: Optional[str] = Field(None, min_length=2, max_length=100)
    father_name: Optional[str] = Field(None, min_length=2, max_length=80)
    birth_date: Optional[date] = None
    gender: Optional[Gender] = None
    address: Optional[str] = Field(None, min_length=2, max_length=300)
    admin_note: Optional[str] = None
    bio: Optional[str] = None
    field_of_study: Optional[str] = Field(None, max_length=255)
    education_level: Optional[EducationLevel] = None
    referral_source: Optional[ReferralSources] = None

    @model_validator(mode="after")
    def validate_update_data(self):
        for field in self.model_fields_set:
            value = getattr(self, field)
            if value is None and field not in NULLABLE_FIELDS: raise ValueError(f"{field} cannot be null")
            if isinstance(value, str) and not value.strip() and field not in NULLABLE_FIELDS: raise ValueError(f"{field} cannot be an empty string")
        return self


class PersonOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: UUID
    user_id: UUID
    first_name: str
    last_name: str
    father_name: str
    birth_date: date
    gender: Gender
    address: str
    admin_note: Optional[str] = None
    bio: Optional[str] = None
    field_of_study: Optional[str] = None
    education_level: EducationLevel
    referral_source: ReferralSources
    updated_at: Optional[datetime] = None
    created_at: datetime

    staff_profile: Optional[StaffProfileOut] = None
    student_profile: Optional[StudentProfileOut] = None
    
    @computed_field
    @property
    def full_name(self) -> str:
        return f"{self.first_name} {self.last_name}"
    
    # specialties: Optional[list[UserSpecialtyOut]] = Field(None, validation_alias="user_specialties")
    # files: Optional[list[FileAttachmentSummary]] = Field(None, validation_alias="file_attachments")


class PersonPublic(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: UUID
    first_name: str
    last_name: str
    gender: Gender
    bio: Optional[str] = None
    job_title: Optional[str] = Field(None, validation_alias=AliasPath("staff_profile", "job_title"))

    @computed_field
    @property
    def full_name(self) -> str:
        return f"{self.first_name} {self.last_name}"