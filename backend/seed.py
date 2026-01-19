from sqlmodel import Session, select
from datetime import date, timedelta
from backend.main import engine, create_db_and_tables
from backend.models import Project, Zone, Contractor, WorkItem, DailyReport

def seed():
    create_db_and_tables()
    with Session(engine) as session:
        # Check if data already exists to avoid duplicates
        existing_project = session.exec(select(Project)).first()
        if existing_project:
            print("Data already exists. Skipping seed.")
            return

        print("Seeding data...")

        # 1. Project
        project = Project(name="Skyline Tower", address="123 Main St")
        session.add(project)

        # 2. Zone
        zone = Zone(name="Floor 1", project=project)
        session.add(zone)

        # 3. Contractor
        contractor = Contractor(name="Concrete Pro Ltd")
        session.add(contractor)

        # Commit to get IDs
        session.commit()
        session.refresh(project)
        session.refresh(zone)
        session.refresh(contractor)

        # 4. WorkItem
        start_date = date.today()
        end_date = start_date + timedelta(days=30)

        work_item = WorkItem(
            project_id=project.id,
            zone_id=zone.id,
            contractor_id=contractor.id,
            work_type_name="Concrete Pouring",
            planned_volume=500.0,
            unit="m3",
            start_date=start_date,
            end_date=end_date,
            status="In Progress"
        )
        session.add(work_item)
        session.commit()
        session.refresh(work_item)

        # 5. Daily Reports (Simulate 5 days of work)
        for i in range(5):
            report_date = start_date + timedelta(days=i)
            # Simulate varying volume (e.g., 15-20 m3/day)
            volume = 15.0 + i
            report = DailyReport(
                work_item_id=work_item.id,
                date=report_date,
                volume=volume,
                comment=f"Day {i+1} progress"
            )
            session.add(report)

        session.commit()
        print("Seeding complete.")

if __name__ == "__main__":
    seed()
