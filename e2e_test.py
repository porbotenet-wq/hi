import subprocess
import time
import os
import signal
import sys
from playwright.sync_api import sync_playwright

def kill_processes(processes):
    for p in processes:
        if p.poll() is None:
            p.terminate()
            try:
                p.wait(timeout=5)
            except subprocess.TimeoutExpired:
                p.kill()

def main():
    print("Starting backend and frontend servers...")

    # Start backend
    backend_process = subprocess.Popen(
        [sys.executable, "-m", "uvicorn", "backend.main:app", "--port", "8000"],
        env=dict(os.environ, PYTHONPATH=".")
    )

    # Start frontend
    frontend_process = subprocess.Popen(
        ["npm", "run", "dev"],
        cwd="frontend"
    )

    # Wait for servers to spin up
    print("Waiting for servers to start...")
    time.sleep(10)

    try:
        with sync_playwright() as p:
            browser = p.chromium.launch(headless=True)
            context = browser.new_context(record_video_dir="videos/")
            page = context.new_page()

            print("Navigating to frontend...")
            page.goto("http://localhost:5173")

            # Wait for some content to load
            page.wait_for_selector("text=Construction Dashboard", timeout=10000)

            print("Taking screenshot...")
            page.screenshot(path="screenshot.png")

            context.close()
            browser.close()

            print("Frontend verification completed successfully.")

    except Exception as e:
        print(f"Error during Playwright execution: {e}")

    finally:
        print("Shutting down servers...")
        kill_processes([backend_process, frontend_process])

if __name__ == "__main__":
    main()
