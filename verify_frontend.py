from playwright.sync_api import sync_playwright, expect

def run():
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page()

        # Capture console logs
        page.on("console", lambda msg: print(f"Console: {msg.text}"))
        page.on("pageerror", lambda err: print(f"Page Error: {err}"))

        # Navigate to home
        # Wait for potential loading
        try:
            page.goto("http://localhost:5173", timeout=10000)
            page.wait_for_load_state("networkidle")
        except Exception as e:
            print(f"Navigation failed: {e}")
            return

        # Verify title
        try:
            expect(page.get_by_role("heading", name="Construction Control Dashboard")).to_be_visible(timeout=5000)

            # Verify Projects list
            expect(page.get_by_text("Skyline Tower")).to_be_visible()
            expect(page.get_by_text("123 Main St")).to_be_visible()

            # Verify Contractors list
            expect(page.get_by_text("Alpha Builders")).to_be_visible()

            # Verify Work Items list
            expect(page.get_by_text("Concrete Pouring")).to_be_visible()

            print("Verification successful!")
        except Exception as e:
            print(f"Verification failed: {e}")

        # Take screenshot regardless of success/failure
        page.screenshot(path="verification_screenshot.png")

        browser.close()

if __name__ == "__main__":
    run()
