"""Local built-site checks; requires Playwright and Chromium, no external destinations opened."""
from playwright.sync_api import sync_playwright
from urllib.parse import urlsplit
import os

base = os.getenv("ARCHIVE_TEST_URL", "http://127.0.0.1:4173")
browser_path = os.getenv("CHROMIUM_PATH")
checks = 0
external = []
errors = []
def assert_check(condition, name):
    global checks
    assert condition, name
    checks += 1

with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=browser_path, args=["--no-sandbox"])
    page = browser.new_page(viewport={"width": 390, "height": 844}, reduced_motion="reduce")
    def route(r):
        if urlsplit(r.request.url).netloc == urlsplit(base).netloc:
            r.continue_()
        else:
            external.append(urlsplit(r.request.url).hostname)
            r.abort()
    page.route("**/*", route)
    page.on("pageerror", lambda err: errors.append(str(err)))
    page.goto(base)
    assert_check(page.get_by_role("heading", name="CREATING FUTURE ENDEAVOURS").is_visible(), "portrait landing immediately usable")
    assert_check(page.locator("video").count() == 0, "no autoplay")
    nav = page.get_by_role("navigation", name="Main navigation")
    assert_check(nav.get_by_role("link", name="Events", exact=True).count() == 0, "closed mobile nav hidden from accessibility tree")
    toggle = page.get_by_role("button", name="Open navigation")
    toggle.focus()
    page.keyboard.press("Enter")
    assert_check(toggle.get_attribute("aria-expanded") == "true", "keyboard opens menu")
    page.keyboard.press("Escape")
    assert_check(toggle.get_attribute("aria-expanded") == "false" and toggle.evaluate("(e)=>e===document.activeElement"), "escape returns focus")
    toggle.click()
    nav.get_by_role("link", name="Events", exact=True).click()
    assert_check(page.get_by_role("heading", name="Archived Events").is_visible(), "mobile menu opens catalog")
    assert_check(page.get_by_role("button",name="Open navigation").get_attribute("aria-expanded")=="false", "navigation closes after selecting")
    links = page.locator('a[href^="/event-details/"]')
    hrefs = links.evaluate_all("(xs)=>xs.map(x=>x.getAttribute('href'))")
    assert_check(len(hrefs)==40 and len(set(hrefs))==40, "40 unique catalog routes")
    assert_check(page.evaluate("document.documentElement.scrollWidth <= innerWidth"), "catalog fits mobile viewport")
    for link in hrefs:
        page.goto(base+link, wait_until="domcontentloaded")
        page.get_by_text("Registration is unavailable in this historical archive.",exact=False).wait_for()
        assert page.get_by_role("navigation",name="Main navigation").count()==1
        assert page.locator('main').count()==1
        assert page.locator('a[href*="forms.gle"],a[href*="docs.google.com/forms"]').count()==0
        assert page.get_by_role("link",name="Return to event catalog").is_visible()
        assert page.get_by_role("heading",level=1).count()==1
        checks += 1
    page.goto(base+"/event-details/99999")
    assert_check(page.get_by_role("heading",name="Event Not Found").is_visible(), "unknown event")
    page.goto(base+"/faq")
    faq=page.get_by_role("button",name="How do I register for events?")
    faq.focus()
    page.keyboard.press("Space")
    assert_check(faq.get_attribute("aria-expanded")=="true" and page.get_by_text("Registration is unavailable in this historical archive.",exact=True).is_visible(),"keyboard FAQ expansion")
    page.keyboard.press("Space")
    assert_check(faq.get_attribute("aria-expanded")=="false" and not page.get_by_text("Registration is unavailable in this historical archive.",exact=True).is_visible(),"keyboard FAQ closure")
    page.goto(base+"/leaderboard")
    assert_check(page.get_by_text("Not a live scoreboard.", exact=False).is_visible(),"historical points notice")
    assert_check(page.locator(".dept").count()==8,"eight historical departments")
    page.goto(base+"/contact")
    assert_check(page.locator("iframe").count()==0 and page.get_by_role("navigation").count()==1,"contact has no external embed or duplicate nav")
    page.set_viewport_size({"width":1280,"height":800})
    page.goto(base+"/events")
    assert_check(page.get_by_role("navigation").get_by_role("link",name="Events",exact=True).get_attribute("aria-current")=="page","desktop current page")
    assert_check(not external,"no third-party requests initiated")
    assert_check(not errors,"no browser exceptions")
    browser.close()
print(f"{checks} built-browser checks passed; zero external requests")
