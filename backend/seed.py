from sqlmodel import Session, select
from datetime import date, timedelta
from backend.main import engine, create_db_and_tables
from backend.models import Project, Zone, Contractor, WorkItem

def seed():
    create_db_and_tables()
    with Session(engine) as session:
        # Check if data exists
        if session.exec(select(Project)).first():
            print("Data already exists.")
            return

        print("Seeding data...")

        # Projects
        p1 = Project(name="Skyline Tower", address="123 Main St")
        p2 = Project(name="River Bridge", address="456 River Rd")
        session.add(p1)
        session.add(p2)
        session.commit()
        session.refresh(p1)
        session.refresh(p2)

        # Zones
        z1 = Zone(name="Foundation", project_id=p1.id)
        z2 = Zone(name="Floor 1", project_id=p1.id)
        z3 = Zone(name="Pillar A", project_id=p2.id)
        session.add(z1)
        session.add(z2)
        session.add(z3)
        session.commit()
        session.refresh(z1)
        session.refresh(z2)
        session.refresh(z3)

        # Contractors
        c1 = Contractor(name="Alpha Construction")
        c2 = Contractor(name="Beta Builders")
        session.add(c1)
        session.add(c2)
        session.commit()
        session.refresh(c1)
        session.refresh(c2)

        # Work Items
        w1 = WorkItem(
            project_id=p1.id,
            zone_id=z1.id,
            contractor_id=c1.id,
            work_type_name="Excavation",
            planned_volume=1000.0,
            unit="m3",
            start_date=date.today(),
            end_date=date.today() + timedelta(days=30),
            status="In Progress"
        )
        w2 = WorkItem(
            project_id=p1.id,
            zone_id=z2.id,
            contractor_id=c2.id,
            work_type_name="Concrete Pouring",
            planned_volume=500.0,
            unit="m3",
            start_date=date.today() + timedelta(days=10),
            end_date=date.today() + timedelta(days=40),
            status="Planned"
        )
        session.add(w1)
        session.add(w2)
        session.commit()

        print("Seeding complete.")

if __name__ == "__main__":
    seed()
