import { chromium } from "playwright-core";

const browser = await chromium.launch({
  executablePath:
    "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
  headless: true,
});

for (const viewport of [
  { name: "mobile", width: 390, height: 844 },
  { name: "desktop", width: 1366, height: 768 },
]) {
  const context = await browser.newContext({ viewport });
  const page = await context.newPage();
  const errors = [];
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  await page.goto("http://localhost:3000", { waitUntil: "networkidle" });
  const trigger = page.getByRole("button", {
    name: "Open quick contact options",
  });
  await trigger.click();
  const phoneHref = await page
    .getByRole("link", { name: /Phone Call/ })
    .getAttribute("href");
  const whatsappHref = await page
    .getByRole("link", { name: /WhatsApp Call/ })
    .getAttribute("href");
  await page.screenshot({ path: `.qa/contact-launcher-${viewport.name}.png` });
  await page.keyboard.press("Escape");
  const closesWithEscape =
    (await page
      .getByRole("button", { name: "Open quick contact options" })
      .getAttribute("aria-expanded")) === "false";
  await page.getByRole("button", { name: "Open quick contact options" }).click();
  await page.locator("h1").click();
  const closesOutside =
    (await page
      .getByRole("button", { name: "Open quick contact options" })
      .getAttribute("aria-expanded")) === "false";
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - window.innerWidth,
  );
  await page.goto("http://localhost:3000/about", { waitUntil: "networkidle" });
  const absentOutsideHome =
    (await page.getByRole("button", { name: /quick contact options/ }).count()) ===
    0;
  console.log(viewport.name, {
    phoneHref,
    whatsappHref,
    closesWithEscape,
    closesOutside,
    overflow,
    absentOutsideHome,
    errors,
  });
  await context.close();
}

await browser.close();
