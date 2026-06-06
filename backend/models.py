from typing import Optional, List
from datetime import date, datetime, timezone
from uuid import UUID, uuid4
from sqlmodel import Field, SQLModel, Relationship

# --- Base Models ---

class ProjectBase(SQLModel):
    name: str
    address: Optional[str] = None

class ZoneBase(SQLModel):
    name: str

class ContractorBase(SQLModel):
    name: str
    discipline_rating: float = 5.0

class WorkItemBase(SQLModel):
    work_type_name: str
    planned_volume: float
    unit: str
    start_date: date
    end_date: date
    status: str = "Planned"

class DailyReportBase(SQLModel):
    date: date
    volume: float
    photo_url: Optional[str] = None
    comment: Optional[str] = None

# --- Table Models ---

class Project(ProjectBase, table=True):
    id: UUID = Field(default_factory=uuid4, primary_key=True)
    zones: List["Zone"] = Relationship(back_populates="project")
    work_items: List["WorkItem"] = Relationship(back_populates="project")

class Zone(ZoneBase, table=True):
    id: UUID = Field(default_factory=uuid4, primary_key=True)
    project_id: UUID = Field(foreign_key="project.id")
    project: Project = Relationship(back_populates="zones")
    work_items: List["WorkItem"] = Relationship(back_populates="zone")

class Contractor(ContractorBase, table=True):
    id: UUID = Field(default_factory=uuid4, primary_key=True)
    work_items: List["WorkItem"] = Relationship(back_populates="contractor")

class WorkItem(WorkItemBase, table=True):
    id: UUID = Field(default_factory=uuid4, primary_key=True)
    project_id: UUID = Field(foreign_key="project.id")
    zone_id: UUID = Field(foreign_key="zone.id")
    contractor_id: UUID = Field(foreign_key="contractor.id")

    project: Project = Relationship(back_populates="work_items")
    zone: Zone = Relationship(back_populates="work_items")
    contractor: Contractor = Relationship(back_populates="work_items")
    reports: List["DailyReport"] = Relationship(back_populates="work_item")

class DailyReport(DailyReportBase, table=True):
    id: UUID = Field(default_factory=uuid4, primary_key=True)
    work_item_id: UUID = Field(foreign_key="workitem.id")
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

    work_item: WorkItem = Relationship(back_populates="reports")

# --- Create Models (DTOs) ---

class ProjectCreate(ProjectBase):
    pass

class ZoneCreate(ZoneBase):
    pass

class ContractorCreate(ContractorBase):
    pass

class WorkItemCreate(WorkItemBase):
    project_id: UUID
    zone_id: UUID
    contractor_id: UUID

class DailyReportCreate(DailyReportBase):
    work_item_id: UUID
