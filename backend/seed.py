from sqlmodel import Session, select
from backend.models import Project, Zone, Contractor, WorkItem, DailyReport
from backend.main import engine, create_db_and_tables
from datetime import date, timedelta

def seed():
    create_db_and_tables()
    with Session(engine) as session:
        # Check if data exists
        if session.exec(select(Project)).first():
            print("Data already exists. Skipping seed.")
            return

        # Create Project
        project = Project(name="Skyline Tower", address="123 Main St")
        session.add(project)
        session.commit()
        session.refresh(project)

        # Create Zone
        zone = Zone(name="Zone 1 - Foundation", project_id=project.id)
        session.add(zone)
        session.commit()
        session.refresh(zone)

        # Create Contractor
        contractor = Contractor(name="Concrete Experts Ltd")
        session.add(contractor)
        session.commit()
        session.refresh(contractor)

        # Create WorkItem (Plan)
        start_date = date.today()
        end_date = start_date + timedelta(days=30)
        work_item = WorkItem(
            project_id=project.id,
            zone_id=zone.id,
            contractor_id=contractor.id,
            work_type_name="Foundation Pouring",
            planned_volume=500.0,
            unit="m3",
            start_date=start_date,
            end_date=end_date,
            status="Planned"
        )
        session.add(work_item)
        session.commit()
        session.refresh(work_item)

        # Create Report (Fact)
        report = DailyReport(
            work_item_id=work_item.id,
            date=start_date,
            volume=50.0,
            comment="Initial pour",
            photo_url="http://example.com/photo.jpg"
        )
        session.add(report)
        session.commit()

        print(f"Seeded: Project {project.id}, Contractor {contractor.id}, WorkItem {work_item.id}")

if __name__ == "__main__":
    seed()
