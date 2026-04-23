/**
 * record-scroll.js
 * Nimmt die isoplus.de Startseite mit Scroll-Animation als MP4 auf.
 * Run: node record-scroll.js
 * Output: public/scroll-recording.webm (dann in MP4 konvertieren)
 */

const puppeteer = require('puppeteer');
const { PuppeteerScreenRecorder } = require('puppeteer-screen-recorder');
const path = require('path');

const URL = 'https://isoplus.de';
const OUTPUT = path.join(__dirname, 'public', 'scroll-recording.webm');

async function record() {
  console.log('Starting browser...');
  const browser = await puppeteer.launch({
    headless: 'new',
    args: [
      '--no-sandbox',
      '--disable-setuid-sandbox',
      '--window-size=1920,1080',
    ],
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1920, height: 1080 });

  console.log('Navigating to', URL);
  await page.goto(URL, { waitUntil: 'networkidle2', timeout: 30000 });

  // Accept cookies if banner appears
  try {
    await page.click('[class*="cookie"] button, [id*="accept"], [class*="accept"]');
    await new Promise(r => setTimeout(r, 1000));
  } catch {}

  const recorder = new PuppeteerScreenRecorder(page, {
    followNewTab: false,
    fps: 30,
    videoFrame: { width: 1920, height: 1080 },
    aspectRatio: '16:9',
  });

  await recorder.start(OUTPUT);
  console.log('Recording started...');

  // Wait for page to settle
  await new Promise(r => setTimeout(r, 2000));

  // Smooth scroll down slowly to show on-scroll animations
  const totalHeight = await page.evaluate(() => document.body.scrollHeight);
  const steps = 120;
  const stepSize = totalHeight / steps;

  for (let i = 0; i < steps; i++) {
    await page.evaluate((y) => window.scrollBy({ top: y, behavior: 'smooth' }), stepSize);
    await new Promise(r => setTimeout(r, 120)); // ~30fps pace
  }

  // Pause at bottom
  await new Promise(r => setTimeout(r, 1500));

  await recorder.stop();
  await browser.close();

  console.log('Done! Saved to:', OUTPUT);
  console.log('Convert to MP4 with: ffmpeg -i public/scroll-recording.webm -c:v libx264 public/scroll-video.mp4');
}

record().catch(console.error);
