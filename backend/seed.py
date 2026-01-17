from sqlmodel import Session, select, create_engine, SQLModel
from datetime import date, timedelta
from backend.models import Project, Zone, Contractor, WorkItem

# Setup DB connection
sqlite_file_name = "database.db"
sqlite_url = f"sqlite:///{sqlite_file_name}"
engine = create_engine(sqlite_url)

def create_db_and_tables():
    SQLModel.metadata.create_all(engine)

def seed():
    create_db_and_tables()
    with Session(engine) as session:
        # Check if we already have data
        if session.exec(select(Project)).first():
            print("Database already seeded.")
            return

        print("Seeding database...")

        # 1. Create Project
        project = Project(name="Skyline Tower", address="123 Main St")
        session.add(project)
        session.commit()
        session.refresh(project)
        print(f"Created Project: {project.name} ({project.id})")

        # 2. Create Zone
        zone = Zone(name="Level 1", project_id=project.id)
        session.add(zone)
        session.commit()
        session.refresh(zone)
        print(f"Created Zone: {zone.name} ({zone.id})")

        # 3. Create Contractor
        contractor = Contractor(name="Heavy Builders Inc.")
        session.add(contractor)
        session.commit()
        session.refresh(contractor)
        print(f"Created Contractor: {contractor.name} ({contractor.id})")

        # 4. Create Work Item
        work_item = WorkItem(
            project_id=project.id,
            zone_id=zone.id,
            contractor_id=contractor.id,
            work_type_name="Concrete Foundation",
            planned_volume=500.0,
            unit="m3",
            start_date=date.today(),
            end_date=date.today() + timedelta(days=14),
            status="Planned"
        )
        session.add(work_item)
        session.commit()
        session.refresh(work_item)
        print(f"Created Work Item: {work_item.work_type_name} ({work_item.id})")

        print("Seeding complete!")

if __name__ == "__main__":
    seed()
