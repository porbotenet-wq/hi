import httpx
from datetime import date, timedelta
import sys

BASE_URL = "http://localhost:8000"

def populate():
    # Create Project
    try:
        r = httpx.post(f"{BASE_URL}/projects", json={"name": "Skyline Tower", "address": "123 Main St"})
        r.raise_for_status()
        p_data = r.json()
        p_id = p_data["id"]
        print(f"Created Project: {p_id}")

        # Create Zone
        r = httpx.post(f"{BASE_URL}/projects/{p_id}/zones", json={"name": "Zone 1"})
        r.raise_for_status()
        z_data = r.json()
        z_id = z_data["id"]
        print(f"Created Zone: {z_id}")

        # Create Contractor
        r = httpx.post(f"{BASE_URL}/contractors", json={"name": "Alpha Builders", "discipline_rating": 4.8})
        r.raise_for_status()
        c_data = r.json()
        c_id = c_data["id"]
        print(f"Created Contractor: {c_id}")

        # Create Work Item
        start_date = date.today().isoformat()
        end_date = (date.today() + timedelta(days=30)).isoformat()
        r = httpx.post(f"{BASE_URL}/work-items", json={
            "project_id": p_id,
            "zone_id": z_id,
            "contractor_id": c_id,
            "work_type_name": "Concrete Pouring",
            "planned_volume": 500.0,
            "unit": "m3",
            "start_date": start_date,
            "end_date": end_date,
            "status": "Planned"
        })
        r.raise_for_status()
        w_data = r.json()
        w_id = w_data["id"]
        print(f"Created Work Item: {w_id}")

    except Exception as e:
        print(f"Error: {e}")
        sys.exit(1)

if __name__ == "__main__":
    populate()
