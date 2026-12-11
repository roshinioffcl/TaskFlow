from pydantic import BaseModel, Field
from datetime import datetime
from typing import Literal


class TaskCreate(BaseModel):
    title: str = Field(min_length=1, max_length=200)
    description: str | None = None
    status: Literal["todo", "in_progress", "completed"] = "todo"
    priority: Literal["low", "medium", "high", "urgent"] = "medium"


class TaskUpdate(BaseModel):
    title: str | None = Field(default=None, min_length=1, max_length=200)
    description: str | None = None
    status: Literal["todo", "in_progress", "completed"] | None = None
    priority: Literal["low", "medium", "high", "urgent"] | None = None


class TaskResponse(BaseModel):
    id: int
    title: str
    description: str | None
    status: str
    priority: str
    user_id: int
    created_at: datetime
    updated_at: datetime

    model_config = {"from_attributes": True}