from sqlmodel import Session, create_engine, select
from datetime import date, timedelta
from backend.models import Project, Zone, Contractor, WorkItem, DailyReport
# Re-use engine creation logic or just point to same DB file
from backend.main import engine, create_db_and_tables

def seed():
    create_db_and_tables()

    with Session(engine) as session:
        # Check if data exists
        if session.exec(select(Project)).first():
            print("Data already exists.")
            # Print existing IDs for convenience
            project = session.exec(select(Project)).first()
            contractor = session.exec(select(Contractor)).first()
            work_item = session.exec(select(WorkItem)).first()
            print(f"Existing Project ID: {project.id}")
            print(f"Existing Contractor ID: {contractor.id}")
            if work_item:
                print(f"Existing Work Item ID: {work_item.id}")
            return

        print("Seeding data...")

        # Create Project
        project = Project(name="Skyline Tower", address="123 Main St")
        session.add(project)

        # Create Zone
        zone = Zone(name="Level 1", project=project)
        session.add(zone)

        # Create Contractor
        contractor = Contractor(name="MegaBuild Inc", discipline_rating=4.8)
        session.add(contractor)

        # Create Work Item
        work_item = WorkItem(
            work_type_name="Concrete Pouring",
            planned_volume=100.0,
            unit="m3",
            start_date=date.today() - timedelta(days=10),
            end_date=date.today() + timedelta(days=10),
            project=project,
            zone=zone,
            contractor=contractor,
            status="In Progress"
        )
        session.add(work_item)

        # Create some reports
        report1 = DailyReport(
            date=date.today() - timedelta(days=5),
            volume=20.0,
            comment="First pour",
            work_item=work_item
        )
        report2 = DailyReport(
            date=date.today() - timedelta(days=2),
            volume=30.0,
            comment="Second pour",
            work_item=work_item
        )
        session.add(report1)
        session.add(report2)

        session.commit()
        print("Seed data created successfully.")
        print(f"Project ID: {project.id}")
        print(f"Contractor ID: {contractor.id}")
        print(f"Work Item ID: {work_item.id}")

if __name__ == "__main__":
    seed()
