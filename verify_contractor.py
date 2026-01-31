from playwright.sync_api import sync_playwright, expect
import httpx

def get_contractor_id():
    try:
        r = httpx.get("http://localhost:8000/contractors")
        r.raise_for_status()
        contractors = r.json()
        if contractors:
            return contractors[0]["id"]
    except Exception as e:
        print(f"API Error: {e}")
    return None

def run():
    cid = get_contractor_id()
    if not cid:
        print("No contractor found via API.")
        return

    print(f"Testing with Contractor ID: {cid}")

    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page()

        # Navigate to Contractor View
        try:
            page.goto("http://localhost:5173/contractor")
            page.wait_for_load_state("networkidle")
        except Exception as e:
            print(f"Navigation failed: {e}")
            return

        # Enter ID
        try:
            page.fill("input[placeholder='Enter ID...']", cid)

            # Click Login
            page.click("button:text('Login')")

            # Verify tasks are loaded
            expect(page.get_by_text("My Tasks")).to_be_visible(timeout=5000)
            print("Login successful, tasks visible.")

            # Verify specific task
            expect(page.get_by_text("Concrete Pouring")).to_be_visible()

        except Exception as e:
            print(f"Verification failed: {e}")
            page.screenshot(path="contractor_failure.png")

        page.screenshot(path="contractor_success.png")
        browser.close()

if __name__ == "__main__":
    run()
