import { mkdir } from "node:fs/promises";
import { chromium } from "playwright-core";

const baseUrl = process.env.QA_BASE_URL ?? "http://localhost:3000";
const executablePath =
  process.env.CHROME_PATH ??
  "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe";
const routes = [
  "/",
  "/about",
  "/services",
  "/projects",
  "/gallery",
  "/csr-achievements",
  "/certificates",
  "/blog",
  "/contact",
  "/quotation",
];
const viewports = [
  { name: "mobile-360x800", width: 360, height: 800 },
  { name: "mobile-390x844", width: 390, height: 844 },
  { name: "tablet-768x1024", width: 768, height: 1024 },
  { name: "desktop-1024x768", width: 1024, height: 768 },
  { name: "desktop-1440x900", width: 1440, height: 900 },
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
    page.on("requestfailed", (request) =>
      errors.push(
        `request: ${request.url()} / ${request.failure()?.errorText}`,
      ),
    );

    const response = await page.goto(`${baseUrl}${route}`, {
      waitUntil: "networkidle",
    });
    await page.waitForTimeout(250);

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
    }));

    const slug = route === "/" ? "home" : route.slice(1);
    await page.screenshot({
      path: `.qa/${viewport.name}-${slug}.png`,
      fullPage: false,
    });
    if (
      route === "/" &&
      ["mobile-390x844", "desktop-1024x768"].includes(viewport.name)
    ) {
      await page.screenshot({
        path: `.qa/${viewport.name}-home-full.png`,
        fullPage: true,
      });
    }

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

const interactionContext = await browser.newContext({
  viewport: { width: 390, height: 844 },
});
const interactionPage = await interactionContext.newPage();
await interactionPage.goto(baseUrl, { waitUntil: "networkidle" });

const menuButton = interactionPage.getByRole("button", {
  name: "Open navigation menu",
});
await menuButton.click();
const menuOpened = await menuPageState(interactionPage);
await interactionPage.keyboard.press("Escape");
const menuClosed =
  (await interactionPage
    .getByRole("button", { name: "Open navigation menu" })
    .getAttribute("aria-expanded")) === "false";

await interactionPage.goto(`${baseUrl}/quotation?service=construction`, {
  waitUntil: "networkidle",
});
const servicePreselected =
  (await interactionPage.locator("#service").inputValue()) === "construction";
await interactionPage
  .getByRole("button", { name: "Request a quotation" })
  .click();
const validationErrors = await interactionPage.getByRole("alert").count();
await interactionPage.locator("#quote-name").fill("Amina Rahman");
await interactionPage.locator("#quote-phone").fill("+8801712345678");
await interactionPage.locator("#quote-email").fill("amina@example.com");
await interactionPage.locator("#quote-location").fill("Dhaka");
await interactionPage
  .locator("#quote-requirements")
  .fill("Need a quote.");
await interactionPage.getByRole("checkbox").check();
await interactionPage
  .getByRole("button", { name: "Request a quotation" })
  .click();
const quoteMinValidation = await interactionPage
  .getByText("Add a little more detail (at least 20 characters).")
  .isVisible();

await interactionPage.goto(`${baseUrl}/gallery`, { waitUntil: "networkidle" });
const galleryItem = interactionPage.getByRole("button", { name: /Open Construction capability/i }).first();
const hasGalleryItem = await galleryItem.count() > 0;
if (hasGalleryItem) await galleryItem.click();
const lightboxOpened = hasGalleryItem && await interactionPage.getByRole("dialog").isVisible();
if (lightboxOpened) await interactionPage.keyboard.press("Escape");
const lightboxClosed = !lightboxOpened || (await interactionPage.getByRole("dialog").count()) === 0;

await interactionPage.goto(`${baseUrl}/projects`, { waitUntil: "networkidle" });
await interactionPage.locator('select[name="projectStatus"]').selectOption("ONGOING");
await interactionPage.getByRole("button", { name: "Apply filters" }).click();
const projectFilterApplied = new URL(interactionPage.url()).searchParams.get("projectStatus") === "ONGOING";
await interactionContext.close();

const sliderContext = await browser.newContext({
  viewport: { width: 1366, height: 768 },
});
const sliderPage = await sliderContext.newPage();
const sliderErrors = [];
sliderPage.on("console", (message) => {
  if (message.type() === "error") sliderErrors.push(message.text());
});
sliderPage.on("pageerror", (error) => sliderErrors.push(error.message));
await sliderPage.goto(baseUrl, { waitUntil: "networkidle" });

const sliderCycles = await sliderPage.evaluate(
  () =>
    new Promise((resolve) => {
      const hero = document.querySelector("[data-active-slide]");
      if (!(hero instanceof HTMLElement)) {
        resolve({ sequence: [], intervals: [], blankSamples: 1 });
        return;
      }

      const startedAt = performance.now();
      const transitions = [
        { id: hero.dataset.activeSlide ?? "missing", time: startedAt },
      ];
      let blankSamples = 0;
      const sample = window.setInterval(() => {
        const opacityTotal = [...hero.querySelectorAll("picture")].reduce(
          (sum, picture) => sum + Number(getComputedStyle(picture).opacity),
          0,
        );
        if (opacityTotal < 0.75) blankSamples += 1;
      }, 100);
      const observer = new MutationObserver(() => {
        transitions.push({
          id: hero.dataset.activeSlide ?? "missing",
          time: performance.now(),
        });
        if (transitions.length === 7) {
          observer.disconnect();
          window.clearInterval(sample);
          resolve({
            sequence: transitions.map(({ id }) => id),
            intervals: transitions
              .slice(2)
              .map(({ time }, index) =>
                Math.round(time - transitions[index + 1].time),
              ),
            blankSamples,
          });
        }
      });
      observer.observe(hero, {
        attributes: true,
        attributeFilter: ["data-active-slide"],
      });
      window.setTimeout(() => {
        observer.disconnect();
        window.clearInterval(sample);
        resolve({
          sequence: transitions.map(({ id }) => id),
          intervals: [],
          blankSamples,
          timedOut: true,
        });
      }, 45000);
    }),
);

const imageLoading = await sliderPage.evaluate(() =>
  [...document.querySelectorAll("img[data-hero-image]")].map((image) => ({
    id: image.getAttribute("data-hero-image"),
    loading: image.getAttribute("loading"),
    fetchPriority: image.getAttribute("fetchpriority"),
    currentSrc: image.currentSrc,
    objectPosition: getComputedStyle(image).objectPosition,
  })),
);

await sliderPage.goto(baseUrl, { waitUntil: "networkidle" });
await sliderPage.evaluate(() => {
  const hero = document.querySelector("[data-active-slide]");
  window.scrollTo(0, (hero?.getBoundingClientRect().height ?? 700) + 300);
});
await sliderPage.waitForTimeout(250);
const offscreenBefore = await sliderPage
  .locator("[data-active-slide]")
  .getAttribute("data-active-slide");
await sliderPage.waitForTimeout(6500);
const offscreenAfter = await sliderPage
  .locator("[data-active-slide]")
  .getAttribute("data-active-slide");

await sliderPage.goto(baseUrl, { waitUntil: "networkidle" });
const visibilityBefore = await sliderPage
  .locator("[data-active-slide]")
  .getAttribute("data-active-slide");
await sliderPage.evaluate(() => {
  Object.defineProperty(document, "visibilityState", {
    configurable: true,
    get: () => "hidden",
  });
  document.dispatchEvent(new Event("visibilitychange"));
});
await sliderPage.waitForTimeout(6500);
const visibilityAfter = await sliderPage
  .locator("[data-active-slide]")
  .getAttribute("data-active-slide");
await sliderPage.evaluate(() => {
  Object.defineProperty(document, "visibilityState", {
    configurable: true,
    get: () => "visible",
  });
  document.dispatchEvent(new Event("visibilitychange"));
});
let visibilityResumed = true;
try {
  await sliderPage.waitForFunction(
    (previous) =>
      document
        .querySelector("[data-active-slide]")
        ?.getAttribute("data-active-slide") !== previous,
    visibilityAfter,
    { timeout: 7500 },
  );
} catch {
  visibilityResumed = false;
}
await sliderContext.close();

const reducedContext = await browser.newContext({
  viewport: { width: 1440, height: 900 },
  reducedMotion: "reduce",
});
const reducedPage = await reducedContext.newPage();
await reducedPage.goto(baseUrl, { waitUntil: "networkidle" });
const reducedBefore = await reducedPage
  .locator("[data-active-slide]")
  .getAttribute("data-active-slide");
await reducedPage.waitForTimeout(6500);
const reducedAfter = await reducedPage
  .locator("[data-active-slide]")
  .getAttribute("data-active-slide");
const reducedMotionCanvasCount = await reducedPage.locator("canvas").count();
const reducedImageTransform = await reducedPage
  .locator('img[data-hero-image="construction-civil"]')
  .evaluate((image) => getComputedStyle(image).transform);
await reducedContext.close();
await browser.close();

results.push({
  interactions: {
    menuOpened,
    menuClosed,
    servicePreselected,
    validationErrors,
    quoteMinValidation,
    lightboxOpened,
    lightboxClosed,
    projectFilterApplied,
  },
  slider: {
    ...sliderCycles,
    imageLoading,
    sliderErrors,
    offscreenPaused: offscreenBefore === offscreenAfter,
    offscreenBefore,
    offscreenAfter,
    visibilityPaused: visibilityBefore === visibilityAfter,
    visibilityResumed,
    visibilityBefore,
    visibilityAfter,
    reducedMotionStatic: reducedBefore === reducedAfter,
    reducedBefore,
    reducedAfter,
    reducedMotionCanvasCount,
    reducedImageTransform,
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
