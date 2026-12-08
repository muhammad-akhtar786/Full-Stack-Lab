import { chromium } from 'playwright';
import { spawn } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const screenshotsDir = path.join(rootDir, 'screenshots');

const server = spawn('npx', ['vite', 'preview', '--port', '4173', '--strictPort'], {
  cwd: rootDir,
  stdio: 'ignore',
});

await new Promise((resolve) => setTimeout(resolve, 1500));

const browser = await chromium.launch();
const context = await browser.newContext({ viewport: { width: 1280, height: 800 } });
const page = await context.newPage();

try {
  await page.goto('http://localhost:4173', { waitUntil: 'networkidle' });

  // Add tasks for Task 1 & Task 3
  await page.fill('input[placeholder*="Review React Hooks"]', 'Finish Lab 13 Study Planner');
  await page.selectOption('select', 'high');
  await page.click('button:has-text("Add task")');

  await page.fill('input[placeholder*="Review React Hooks"]', 'Read Context API notes');
  await page.selectOption('select', 'medium');
  await page.click('button:has-text("Add task")');

  // Task 3: TaskForm, TaskStats, TaskList
  await page.screenshot({ path: path.join(screenshotsDir, 'task3.png') });

  // Task 1: Scroll down > 300px to show BackToTop button
  await page.evaluate(() => window.scrollTo(0, 500));
  await page.waitForTimeout(300);
  await page.screenshot({ path: path.join(screenshotsDir, 'task1.png') });

  // Task 2: Scroll to 5000-task catalog & filter
  await page.evaluate(() => window.scrollTo(0, 350));
  await page.fill('input[placeholder*="debounced"]', 'React Hooks');
  await page.waitForTimeout(400);
  await page.screenshot({ path: path.join(screenshotsDir, 'task2.png') });

  // Task 4: Searching... state + offline banner
  await page.evaluate(() => window.scrollTo(0, 0));
  await context.setOffline(true);
  await page.fill('input[placeholder*="debounced"]', 'Context');
  await page.waitForTimeout(50);
  await page.screenshot({ path: path.join(screenshotsDir, 'task4.png') });
  await context.setOffline(false);

  // Task 5: Dark theme + Toast
  await page.click('button:has-text("Dark")');
  await page.fill('input[placeholder*="Review React Hooks"]', 'Test Toast in Dark Mode');
  await page.click('button:has-text("Add task")');
  await page.waitForTimeout(200);
  await page.screenshot({ path: path.join(screenshotsDir, 'task5.png') });

  console.log('Screenshots saved to screenshots/');
} finally {
  await browser.close();
  server.kill();
}
