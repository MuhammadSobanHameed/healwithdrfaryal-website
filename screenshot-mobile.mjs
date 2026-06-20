import { chromium } from 'playwright';
import fs from 'fs';

const routes = ['/', '/hypnosis', '/reiki', '/facereading', '/spiritual', '/contact'];

const browser = await chromium.launch();
const page = await browser.newPage();
await page.setViewportSize({ width: 375, height: 800 });

for (const route of routes) {
  await page.goto(`http://localhost:5173${route}`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(500);
  const name = route === '/' ? 'home' : route.slice(1);

  const totalHeight = await page.evaluate(() => document.documentElement.scrollHeight);
  const viewportHeight = 800;
  const dir = `mobile-screenshots/${name}`;
  fs.mkdirSync(dir, { recursive: true });

  let i = 0;
  for (let y = 0; y < totalHeight; y += viewportHeight) {
    await page.evaluate((y) => window.scrollTo(0, y), y);
    await page.waitForTimeout(300);
    await page.screenshot({ path: `${dir}/${i}.png` });
    i++;
  }
  console.log(`${route}: ${totalHeight}px tall, ${i} screenshots`);
}

await browser.close();
