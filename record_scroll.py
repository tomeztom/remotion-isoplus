"""
record_scroll.py
Scrollt durch isoplus.de, macht Frame-Screenshots, stitcht zu MP4.
"""
import os, asyncio
from pathlib import Path
from playwright.async_api import async_playwright

OUT_DIR = Path("public/scroll_frames")
OUT_DIR.mkdir(parents=True, exist_ok=True)
OUTPUT_MP4 = "public/scroll-video-website.mp4"
URL = "https://isoplus.de"
WIDTH, HEIGHT = 1920, 1080
FPS = 30
SCROLL_DURATION_S = 18   # total scroll time in seconds
TOTAL_FRAMES = FPS * SCROLL_DURATION_S

async def record():
    async with async_playwright() as p:
        browser = await p.chromium.launch(
            headless=True,
            args=["--no-sandbox", "--disable-dev-shm-usage"]
        )
        ctx = await browser.new_context(
            viewport={"width": WIDTH, "height": HEIGHT},
            device_scale_factor=1,
        )
        page = await ctx.new_page()

        print(f"Navigating to {URL}...")
        try:
            await page.goto(URL, wait_until="domcontentloaded", timeout=30000)
        except Exception as e:
            print(f"Navigation warning: {e}")

        await page.wait_for_timeout(2000)

        # Accept cookies
        for sel in ["[id*='accept']", "[class*='accept']", "button:has-text('Akzeptieren')", "button:has-text('Accept')"]:
            try:
                await page.click(sel, timeout=1500)
                print(f"Clicked cookie button: {sel}")
                await page.wait_for_timeout(800)
                break
            except:
                pass

        await page.wait_for_timeout(1500)

        total_height = await page.evaluate("() => document.body.scrollHeight - window.innerHeight")
        print(f"Page scroll height: {total_height}px, capturing {TOTAL_FRAMES} frames at {FPS}fps")

        for i in range(TOTAL_FRAMES):
            progress = i / (TOTAL_FRAMES - 1)
            # Ease in-out scroll
            import math
            eased = (1 - math.cos(progress * math.pi)) / 2
            scroll_y = int(eased * total_height)

            await page.evaluate(f"window.scrollTo(0, {scroll_y})")
            # Short wait for scroll animations to settle
            await page.wait_for_timeout(1000 // FPS)

            frame_path = OUT_DIR / f"frame_{i:04d}.png"
            await page.screenshot(path=str(frame_path), full_page=False)

            if i % 30 == 0:
                print(f"  Frame {i}/{TOTAL_FRAMES} (scroll: {scroll_y}px)")

        await browser.close()
        print("Screenshots done. Stitching to MP4...")

    # ffmpeg stitch
    os.system(
        f"ffmpeg -y -framerate {FPS} "
        f"-i public/scroll_frames/frame_%04d.png "
        f"-c:v libx264 -pix_fmt yuv420p -crf 20 "
        f"{OUTPUT_MP4}"
    )
    print(f"Done! Video: {OUTPUT_MP4}")

asyncio.run(record())
