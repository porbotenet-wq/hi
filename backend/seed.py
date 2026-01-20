from sqlmodel import Session, select
from backend.main import engine, create_db_and_tables
from backend.models import Project, Zone, Contractor, WorkItem
from datetime import date

def seed():
    create_db_and_tables()

    with Session(engine) as session:
        # Check if data already exists to avoid duplicates
        if session.exec(select(Project)).first():
            print("Database already seeded.")
            return

        print("Seeding database...")

        # Create Project
        project = Project(name="Skyline Tower", address="123 Main St, New York, NY")
        session.add(project)
        session.flush() # flush to get ID

        # Create Zone
        zone = Zone(name="Floor 1", project_id=project.id)
        session.add(zone)
        session.flush()

        # Create Contractor
        contractor = Contractor(name="Alpha Construction Ltd", discipline_rating=4.8)
        session.add(contractor)
        session.flush()

        # Create WorkItem
        work_item = WorkItem(
            work_type_name="Concrete Pouring",
            planned_volume=100.0,
            unit="m3",
            start_date=date(2023, 10, 1),
            end_date=date(2023, 10, 10),
            status="In Progress",
            project_id=project.id,
            zone_id=zone.id,
            contractor_id=contractor.id
        )
        session.add(work_item)

        session.commit()

        print(f"Seeded: Project '{project.name}', Zone '{zone.name}', Contractor '{contractor.name}'")
        print(f"Contractor ID: {contractor.id}")

if __name__ == "__main__":
    seed()
