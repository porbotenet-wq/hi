from sqlmodel import Session, select, SQLModel
from backend.main import engine
from backend.models import Project, Zone, Contractor, WorkItem
from datetime import date, timedelta

def seed_data():
    SQLModel.metadata.create_all(engine)

    with Session(engine) as session:
        # Check if we already have data
        existing_project = session.exec(select(Project)).first()
        if existing_project:
            print("Database already contains data. Skipping seed.")
            return

        print("Seeding data...")

        # 1. Create Project
        project = Project(name="Skyline Tower", address="123 Main St, New York, NY")
        session.add(project)
        session.commit()
        session.refresh(project)

        # 2. Create Zones
        zone_a = Zone(name="Zone A (North)", project_id=project.id)
        zone_b = Zone(name="Zone B (South)", project_id=project.id)
        session.add(zone_a)
        session.add(zone_b)
        session.commit()
        session.refresh(zone_a)
        session.refresh(zone_b)

        # 3. Create Contractors
        contractor_1 = Contractor(name="Alpha Construction", discipline_rating=4.8)
        contractor_2 = Contractor(name="Beta Electric", discipline_rating=4.5)
        session.add(contractor_1)
        session.add(contractor_2)
        session.commit()
        session.refresh(contractor_1)
        session.refresh(contractor_2)

        # 4. Create Work Items (Plans)
        start_date = date.today()

        # Work Item 1
        wi1 = WorkItem(
            project_id=project.id,
            zone_id=zone_a.id,
            contractor_id=contractor_1.id,
            work_type_name="Concrete Pouring",
            planned_volume=500.0,
            unit="m3",
            start_date=start_date,
            end_date=start_date + timedelta(days=10),
            status="In Progress"
        )

        # Work Item 2
        wi2 = WorkItem(
            project_id=project.id,
            zone_id=zone_b.id,
            contractor_id=contractor_2.id,
            work_type_name="Wiring Level 1",
            planned_volume=2000.0,
            unit="m",
            start_date=start_date + timedelta(days=5),
            end_date=start_date + timedelta(days=20),
            status="Planned"
        )

        session.add(wi1)
        session.add(wi2)
        session.commit()

        print("Seeding complete!")

if __name__ == "__main__":
    seed_data()
