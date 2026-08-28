import { mkdir } from "node:fs/promises";
import { chromium } from "playwright-core";

const baseUrl = process.env.QA_BASE_URL ?? "http://localhost:3000";
const executablePath =
  process.env.CHROME_PATH ??
  "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe";
const routes = ["/", "/about", "/services", "/contact"];
const viewports = [
  { name: "desktop", width: 1440, height: 1000 },
  { name: "mobile", width: 390, height: 844 },
];

await mkdir(".qa", { recursive: true });
const browser = await chromium.launch({ executablePath, headless: true });
const results = [];

for (const viewport of viewports) {
  const context = await browser.newContext({
    viewport: { width: viewport.width, height: viewport.height },
    deviceScaleFactor: 1,
  });

  for (const route of routes) {
    const page = await context.newPage();
    const errors = [];
    page.on("console", (message) => {
      if (message.type() === "error") errors.push(`console: ${message.text()}`);
    });
    page.on("pageerror", (error) => errors.push(`page: ${error.message}`));

    const response = await page.goto(`${baseUrl}${route}`, {
      waitUntil: "networkidle",
    });
    await page.waitForTimeout(
      route === "/" && viewport.name === "desktop" ? 1200 : 200,
    );

    const audit = await page.evaluate(() => ({
      h1Count: document.querySelectorAll("h1").length,
      overflow: document.documentElement.scrollWidth - window.innerWidth,
      brokenImages: [...document.images]
        .filter((image) => image.complete && image.naturalWidth === 0)
        .map((image) => image.currentSrc || image.src),
      emptyLinks: [...document.querySelectorAll("a")].filter(
        (link) =>
          !link.getAttribute("href") || link.getAttribute("href") === "#",
      ).length,
      overflowElements: [...document.querySelectorAll("body *")]
        .map((element) => {
          const rect = element.getBoundingClientRect();
          return {
            tag: element.tagName,
            className:
              typeof element.className === "string"
                ? element.className.slice(0, 120)
                : "",
            left: Math.round(rect.left),
            right: Math.round(rect.right),
          };
        })
        .filter(
          (element) =>
            element.left < -1 || element.right > window.innerWidth + 1,
        )
        .slice(0, 8),
    }));

    const slug = route === "/" ? "home" : route.slice(1);
    await page.screenshot({
      path: `.qa/${viewport.name}-${slug}.png`,
      fullPage: false,
    });
    results.push({
      viewport: viewport.name,
      route,
      status: response?.status(),
      ...audit,
      errors,
    });
    await page.close();
  }

  await context.close();
}

const mobile = await browser.newContext({
  viewport: { width: 390, height: 844 },
});
const mobilePage = await mobile.newPage();
await mobilePage.goto(baseUrl, { waitUntil: "networkidle" });
const menuButton = mobilePage.getByRole("button", {
  name: "Open navigation menu",
});
await menuButton.click();
const menuOpened = await menuPageState(mobilePage);
await mobilePage.keyboard.press("Escape");
const menuClosed =
  (await mobilePage
    .getByRole("button", { name: "Open navigation menu" })
    .getAttribute("aria-expanded")) === "false";

await mobilePage.goto(`${baseUrl}/contact?service=construction`, {
  waitUntil: "networkidle",
});
const servicePreselected =
  (await mobilePage.locator("#service").inputValue()) === "construction";
await mobilePage.getByRole("button", { name: "Send inquiry" }).click();
const validationErrors = await mobilePage.getByRole("alert").count();
await mobilePage.locator("#name").fill("Amina Rahman");
await mobilePage.locator("#phone").fill("+8801712345678");
await mobilePage.locator("#email").fill("amina@example.com");
await mobilePage.locator("#location").fill("Dhaka");
await mobilePage
  .locator("#summary")
  .fill(
    "We need a disciplined construction delivery discussion for an institutional site.",
  );
await mobilePage.getByRole("checkbox").check();
await mobilePage.getByRole("button", { name: "Send inquiry" }).click();
await mobilePage
  .getByText("Thank you. Your brief is ready for review.")
  .waitFor();
const demoSuccess = await mobilePage
  .getByText("Demo inquiry recorded")
  .isVisible();
await mobile.close();

const reduced = await browser.newContext({
  viewport: { width: 1440, height: 1000 },
  reducedMotion: "reduce",
});
const reducedPage = await reduced.newPage();
await reducedPage.goto(baseUrl, { waitUntil: "networkidle" });
const reducedMotionCanvasCount = await reducedPage.locator("canvas").count();
await reduced.close();
await browser.close();

results.push({
  interactions: {
    menuOpened,
    menuClosed,
    servicePreselected,
    validationErrors,
    demoSuccess,
    reducedMotionCanvasCount,
  },
});

console.log(JSON.stringify(results, null, 2));

async function menuPageState(page) {
  const dialog = page.getByRole("dialog");
  const expanded =
    (await page
      .getByRole("button", { name: "Close navigation menu" })
      .getAttribute("aria-expanded")) === "true";
  return expanded && (await dialog.isVisible());
}
