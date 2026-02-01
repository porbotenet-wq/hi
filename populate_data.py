
import httpx
import random
from datetime import date, timedelta

API_URL = "http://localhost:8000"

def populate():
    print(f"Populating data at {API_URL}...")

    try:
        # 1. Create Project
        project_res = httpx.post(f"{API_URL}/projects", json={"name": "Skyline Tower", "address": "123 Main St"})
        project_res.raise_for_status()
        project = project_res.json()
        print(f"Created Project: {project['name']} ({project['id']})")

        # 2. Create Zones
        zones = []
        for i in range(1, 4):
            z_res = httpx.post(f"{API_URL}/projects/{project['id']}/zones", json={"name": f"Floor {i}"})
            z_res.raise_for_status()
            zones.append(z_res.json())
            print(f"  Created Zone: {zones[-1]['name']} ({zones[-1]['id']})")

        # 3. Create Contractors
        contractors = []
        c_names = ["Alpha Concrete", "Beta Electric", "Gamma Plumbing"]
        for name in c_names:
            c_res = httpx.post(f"{API_URL}/contractors", json={"name": name})
            c_res.raise_for_status()
            contractors.append(c_res.json())
            print(f"Created Contractor: {contractors[-1]['name']} ({contractors[-1]['id']})")

        # 4. Create Work Items
        work_types = ["Concrete Pouring", "Wiring", "Pipe Installation"]
        today = date.today()

        for i in range(5):
            contractor = random.choice(contractors)
            zone = random.choice(zones)
            w_type = random.choice(work_types)

            start_date = today.isoformat()
            end_date = (today + timedelta(days=random.randint(5, 20))).isoformat()

            w_res = httpx.post(f"{API_URL}/work-items", json={
                "project_id": project['id'],
                "zone_id": zone['id'],
                "contractor_id": contractor['id'],
                "work_type_name": w_type,
                "planned_volume": random.randint(100, 500),
                "unit": "m2" if "Concrete" in w_type else "m",
                "start_date": start_date,
                "end_date": end_date,
                "status": "Planned"
            })
            w_res.raise_for_status()
            print(f"  Created WorkItem: {w_type} for {contractor['name']} in {zone['name']}")

        print("Data population complete!")

    except httpx.ConnectError:
        print("Error: Could not connect to backend. Make sure it is running on port 8000.")
    except Exception as e:
        print(f"Error: {e}")

if __name__ == "__main__":
    populate()
