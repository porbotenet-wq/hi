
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


def test_list_endpoints(client):
    # Create some data
    client.post("/projects", json={"name": "P1"})
    client.post("/projects", json={"name": "P2"})

    client.post("/contractors", json={"name": "C1"})

    # We need project ID and zone ID to create work item, but for listing work items
    # we just need them to exist. Let's reuse the full workflow setup or just create minimal deps.
    # Minimal deps:
    p_res = client.post("/projects", json={"name": "P_For_Work"})
    p_id = p_res.json()["id"]
    z_res = client.post(f"/projects/{p_id}/zones", json={"name": "Z1"})
    z_id = z_res.json()["id"]
    c_res = client.post("/contractors", json={"name": "C_For_Work"})
    c_id = c_res.json()["id"]

    client.post("/work-items", json={
        "project_id": p_id,
        "zone_id": z_id,
        "contractor_id": c_id,
        "work_type_name": "W1",
        "planned_volume": 100.0,
        "unit": "m2",
        "start_date": date.today().isoformat(),
        "end_date": date.today().isoformat(),
        "status": "Planned"
    })

    # Test GET /projects
    res_p = client.get("/projects")
    assert res_p.status_code == 200
    projects = res_p.json()
    assert len(projects) >= 3 # P1, P2, P_For_Work
    assert any(p["name"] == "P1" for p in projects)

    # Test GET /contractors
    res_c = client.get("/contractors")
    assert res_c.status_code == 200
    contractors = res_c.json()
    assert len(contractors) >= 2 # C1, C_For_Work
    assert any(c["name"] == "C1" for c in contractors)

    # Test GET /work-items
    res_w = client.get("/work-items")
    assert res_w.status_code == 200
    work_items = res_w.json()
    assert len(work_items) >= 1
    assert work_items[0]["work_type_name"] == "W1"
