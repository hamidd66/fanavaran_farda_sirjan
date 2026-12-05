from uuid import UUID
from datetime import datetime
from typing import Optional, Literal
from pydantic import BaseModel, ConfigDict, Field, AliasPath
from app.schemas.role import RoleOut
from app.schemas.file_attachment import FileAttachmentSummary


class UserRoleCreate(BaseModel):
    model_config = ConfigDict(str_strip_whitespace=True)
    role_name: str = Field(..., min_length=1, max_length=20)

class UserRoleActionItem(BaseModel):
    model_config = ConfigDict(str_strip_whitespace=True)
    role_id: UUID
    action: Literal["assign", "remove"]

class UserRolesActionUpdate(BaseModel):
    model_config = ConfigDict(str_strip_whitespace=True)
    roles: list[UserRoleActionItem] = Field(..., min_length=1)

class UserRoleAccessItem(BaseModel):
    model_config = ConfigDict(str_strip_whitespace=True)
    role_id: UUID
    is_access: bool

class UserRolesAccessUpdate(BaseModel):
    model_config = ConfigDict(str_strip_whitespace=True)
    access_items: list[UserRoleAccessItem] = Field(..., min_length=1)


class UserRoleOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: UUID
    user_id: UUID
    role_id: UUID
    assigned_by: Optional[UUID]
    is_access: bool
    assigned_at: datetime
    role: RoleOut

class UserRoleSummary(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    user_role_id: UUID = Field(validation_alias="id")
    is_access: bool
    
    role_id: UUID
    name: str = Field(validation_alias=AliasPath("role", "name"))
    title: str = Field(validation_alias=AliasPath("role", "title"))
    is_active: bool = Field(validation_alias=AliasPath("role", "is_active"))
    files: list[FileAttachmentSummary] = Field(default_factory=list, validation_alias=AliasPath("role", "file_attachments"))
