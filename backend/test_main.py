
import pytest
from fastapi.testclient import TestClient
from sqlmodel import Session, SQLModel, create_engine, select
from sqlalchemy.pool import StaticPool
from datetime import date, timedelta
from backend.main import app, get_session
from backend.models import WorkItem, Project, Zone, Contractor, DailyReport

# Setup in-memory DB for tests
engine = create_engine(
    "sqlite://",
    connect_args={"check_same_thread": False},
    poolclass=StaticPool
)

def create_db_and_tables():
    SQLModel.metadata.create_all(engine)

def get_test_session():
    with Session(engine) as session:
        yield session

app.dependency_overrides[get_session] = get_test_session

@pytest.fixture(name="client")
def client_fixture():
    create_db_and_tables()
    # Ensure app uses the test engine via dependency override
    app.dependency_overrides[get_session] = get_test_session
    with TestClient(app) as client:
        yield client
    SQLModel.metadata.drop_all(engine)
    app.dependency_overrides.clear()

def test_full_workflow(client):
    # 1. Setup Project
    project_res = client.post("/projects", json={"name": "Test Tower"})
    assert project_res.status_code == 200
    project_id = project_res.json()["id"]

    # 2. Setup Zone
    zone_res = client.post(f"/projects/{project_id}/zones", json={"name": "Zone A"})
    zone_id = zone_res.json()["id"]

    # 3. Setup Contractor
    contractor_res = client.post("/contractors", json={"name": "BuildCorp"})
    contractor_id = contractor_res.json()["id"]

    # 4. Create Work Item (Plan)
    start_date = date.today().isoformat()
    end_date = (date.today() + timedelta(days=10)).isoformat()
    work_item_res = client.post("/work-items", json={
        "project_id": project_id,
        "zone_id": zone_id,
        "contractor_id": contractor_id,
        "work_type_name": "Bricklaying",
        "planned_volume": 100.0,
        "unit": "m2",
        "start_date": start_date,
        "end_date": end_date,
        "status": "Planned"
    })
    assert work_item_res.status_code == 200
    work_item_id = work_item_res.json()["id"]

    # 5. Contractor sees work
    works_res = client.get(f"/contractors/{contractor_id}/works")
    assert len(works_res.json()) == 1
    assert works_res.json()[0]["work_type_name"] == "Bricklaying"

    # 6. Contractor submits report (Fact)
    report_res = client.post("/reports", json={
        "work_item_id": work_item_id,
        "date": start_date,
        "volume": 10.0,
        "photo_url": "http://img.com/1.jpg"
    })
    assert report_res.status_code == 200

    # 7. Check Analysis
    analysis_res = client.get(f"/work-items/{work_item_id}/analysis")
    assert analysis_res.status_code == 200
    data = analysis_res.json()

    # Check logic
    # Day 1 of 11 days. Expected linear progress approx 100/11 * 1 = 9.09
    # Fact = 10.
    # Status should be Ahead.
    assert data["status"] == "Ahead"
    assert data["actual_cumulative"] == 10.0

def test_get_lists(client):
    # 1. Setup Project
    project_res = client.post("/projects", json={"name": "List Project"})
    assert project_res.status_code == 200

    # 2. Setup Contractor
    contractor_res = client.post("/contractors", json={"name": "List Contractor"})
    assert contractor_res.status_code == 200

    # 3. Setup Work Item (requires Zone)
    project_id = project_res.json()["id"]
    contractor_id = contractor_res.json()["id"]
    zone_res = client.post(f"/projects/{project_id}/zones", json={"name": "Zone L"})
    zone_id = zone_res.json()["id"]

    work_item_res = client.post("/work-items", json={
        "project_id": project_id,
        "zone_id": zone_id,
        "contractor_id": contractor_id,
        "work_type_name": "List Work",
        "planned_volume": 50.0,
        "unit": "m",
        "start_date": date.today().isoformat(),
        "end_date": date.today().isoformat(),
        "status": "Planned"
    })
    assert work_item_res.status_code == 200

    # 4. Verify GET /projects
    projects_list = client.get("/projects").json()
    assert len(projects_list) > 0
    assert any(p["name"] == "List Project" for p in projects_list)

    # 5. Verify GET /contractors
    contractors_list = client.get("/contractors").json()
    assert len(contractors_list) > 0
    assert any(c["name"] == "List Contractor" for c in contractors_list)

    # 6. Verify GET /work-items
    work_items_list = client.get("/work-items").json()
    assert len(work_items_list) > 0
    assert any(w["work_type_name"] == "List Work" for w in work_items_list)
