import os
from fastapi import FastAPI, Depends, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from sqlmodel import SQLModel, Session, create_engine, select
from datetime import date, datetime
from typing import List, Optional
from uuid import UUID
from backend.models import (
    Project, Zone, Contractor, WorkItem, DailyReport,
    ProjectCreate, ZoneCreate, ContractorCreate, WorkItemCreate, DailyReportCreate
)
from backend.analytics import calculate_plan_fact

# Database setup
sqlite_file_name = "database.db"
sqlite_url = f"sqlite:///{sqlite_file_name}"
engine = create_engine(sqlite_url, connect_args={"check_same_thread": False})

def create_db_and_tables():
    SQLModel.metadata.create_all(engine)

def get_session():
    with Session(engine) as session:
        yield session

app = FastAPI(title="Construction Control Platform")

allowed_origins_str = os.environ.get("ALLOWED_ORIGINS", "http://localhost:5173,http://localhost:8000")
allowed_origins = [origin.strip() for origin in allowed_origins_str.split(",") if origin.strip()]

app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.on_event("startup")
def on_startup():
    create_db_and_tables()

# --- Endpoints ---

@app.get("/projects", response_model=List[Project])
def get_projects(session: Session = Depends(get_session)):
    statement = select(Project)
    results = session.exec(statement).all()
    return results

@app.post("/projects", response_model=Project)
def create_project(project: ProjectCreate, session: Session = Depends(get_session)):
    db_project = Project.model_validate(project)
    session.add(db_project)
    session.commit()
    session.refresh(db_project)
    return db_project

@app.post("/projects/{project_id}/zones", response_model=Zone)
def create_zone(project_id: UUID, zone: ZoneCreate, session: Session = Depends(get_session)):
    # ZoneCreate does not have project_id, but Zone does.
    # model_validate fails because project_id is missing.
    # We should create dict and add project_id.
    zone_data = zone.model_dump()
    zone_data["project_id"] = project_id
    db_zone = Zone.model_validate(zone_data)
    session.add(db_zone)
    session.commit()
    session.refresh(db_zone)
    return db_zone

@app.get("/contractors", response_model=List[Contractor])
def get_contractors(session: Session = Depends(get_session)):
    statement = select(Contractor)
    results = session.exec(statement).all()
    return results

@app.post("/contractors", response_model=Contractor)
def create_contractor(contractor: ContractorCreate, session: Session = Depends(get_session)):
    db_contractor = Contractor.model_validate(contractor)
    session.add(db_contractor)
    session.commit()
    session.refresh(db_contractor)
    return db_contractor

@app.get("/work-items", response_model=List[WorkItem])
def get_work_items(session: Session = Depends(get_session)):
    statement = select(WorkItem)
    results = session.exec(statement).all()
    return results

@app.post("/work-items", response_model=WorkItem)
def create_work_item(work_item: WorkItemCreate, session: Session = Depends(get_session)):
    db_work_item = WorkItem.model_validate(work_item)
    session.add(db_work_item)
    session.commit()
    session.refresh(db_work_item)
    return db_work_item

@app.get("/contractors/{contractor_id}/works", response_model=List[WorkItem])
def get_contractor_works(contractor_id: UUID, session: Session = Depends(get_session)):
    statement = select(WorkItem).where(WorkItem.contractor_id == contractor_id)
    results = session.exec(statement).all()
    return results

@app.post("/reports", response_model=DailyReport)
def create_report(report: DailyReportCreate, session: Session = Depends(get_session)):
    # Validate that the work item exists
    work_item = session.get(WorkItem, report.work_item_id)
    if not work_item:
        raise HTTPException(status_code=404, detail="Work Item not found")

    db_report = DailyReport.model_validate(report)
    session.add(db_report)
    session.commit()
    session.refresh(db_report)
    return db_report

@app.get("/work-items/{work_item_id}/reports", response_model=List[DailyReport])
def get_work_item_reports(work_item_id: UUID, session: Session = Depends(get_session)):
    statement = select(DailyReport).where(DailyReport.work_item_id == work_item_id)
    results = session.exec(statement).all()
    return results

@app.get("/work-items/{work_item_id}/analysis")
def get_work_item_analysis(work_item_id: UUID, session: Session = Depends(get_session)):
    work_item = session.get(WorkItem, work_item_id)
    if not work_item:
        raise HTTPException(status_code=404, detail="Work Item not found")

    reports = session.exec(select(DailyReport).where(DailyReport.work_item_id == work_item_id)).all()
    reports_data = [{"date": r.date, "volume": r.volume} for r in reports]

    analysis = calculate_plan_fact(
        start_date=work_item.start_date,
        end_date=work_item.end_date,
        total_planned_volume=work_item.planned_volume,
        reports=reports_data,
        current_date=date.today()
    )
    return analysis
