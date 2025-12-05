from playwright.sync_api import sync_playwright

def verify_app():
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page()
        try:
            print("Navigating to app...")
            page.goto("http://localhost:3000")

            # Wait for content to load
            page.wait_for_selector("text=Case Timeline", timeout=10000)
            print("Case Timeline loaded.")

            # Take screenshot of Timeline
            page.screenshot(path="verification/timeline_tab.png")
            print("Timeline screenshot saved.")

            # Click Files tab
            print("Clicking Files tab...")
            # Assuming the tab has text "Files"
            page.click("text=Files")

            # Wait for Files content
            page.wait_for_selector("text=Body Camera Footage", timeout=5000)
            print("Files tab loaded.")

            # Take screenshot of Files
            page.screenshot(path="verification/files_tab.png")
            print("Files screenshot saved.")

        except Exception as e:
            print(f"Error: {e}")
            page.screenshot(path="verification/error.png")
        finally:
            browser.close()

if __name__ == "__main__":
    verify_app()
