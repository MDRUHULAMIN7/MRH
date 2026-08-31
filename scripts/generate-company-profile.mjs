import { readFile, mkdir } from "node:fs/promises";
import { resolve } from "node:path";
import { chromium } from "playwright-core";

const executablePath =
  process.env.CHROME_PATH ??
  "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe";
const outputDirectory = resolve("public/media");
const outputPath = resolve(outputDirectory, "mrh-company-profile.pdf");
const logoPath = resolve(outputDirectory, "logo.jpeg");
const logo = await readFile(logoPath, "base64");

await mkdir(outputDirectory, { recursive: true });
const browser = await chromium.launch({ executablePath, headless: true });
const page = await browser.newPage();

await page.setContent(
  `<!doctype html>
  <html lang="en">
    <head>
      <meta charset="utf-8" />
      <title>MRH Company Profile</title>
      <style>
        @page { size: A4; margin: 0; }
        * { box-sizing: border-box; }
        body { margin: 0; color: #0b0d0f; font-family: Arial, Helvetica, sans-serif; }
        .page { position: relative; width: 210mm; min-height: 297mm; overflow: hidden; padding: 18mm; page-break-after: always; background: #f3f0e8; }
        .page:last-child { page-break-after: auto; }
        .grid { position: absolute; inset: 0; opacity: .42; background-image: linear-gradient(rgba(11,13,15,.055) 1px, transparent 1px), linear-gradient(90deg, rgba(11,13,15,.055) 1px, transparent 1px); background-size: 12mm 12mm; }
        .content { position: relative; z-index: 1; }
        .brand { display: flex; align-items: center; gap: 5mm; }
        .brand img { width: 33mm; height: auto; display: block; }
        .brand-name { font-size: 15pt; font-weight: 800; letter-spacing: -.5px; }
        .tag { margin-top: 2mm; color: #80500a; font-size: 7.5pt; font-weight: 700; letter-spacing: 1.5px; text-transform: uppercase; }
        .rule { margin-top: 10mm; height: 1.2mm; width: 24mm; background: #e7a52b; }
        h1 { margin: 18mm 0 0; max-width: 160mm; font-size: 43pt; line-height: .98; letter-spacing: -2.6px; }
        .lead { max-width: 142mm; margin-top: 10mm; font-size: 13pt; line-height: 1.62; color: #3c4147; }
        .cover-meta { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 1px; margin-top: 23mm; background: rgba(11,13,15,.18); }
        .cover-meta div { min-height: 30mm; padding: 6mm; background: rgba(255,255,255,.6); }
        .number { color: #80500a; font-size: 8pt; font-weight: 800; letter-spacing: 1.4px; }
        .cover-meta strong { display: block; margin-top: 5mm; font-size: 13pt; line-height: 1.25; }
        .footer { position: absolute; z-index: 1; left: 18mm; right: 18mm; bottom: 12mm; display: flex; justify-content: space-between; color: #646a70; font-size: 7.5pt; letter-spacing: .5px; }
        .dark { color: #f3f0e8; background: #0b0d0f; }
        .dark .grid { background-image: linear-gradient(rgba(243,240,232,.055) 1px, transparent 1px), linear-gradient(90deg, rgba(243,240,232,.055) 1px, transparent 1px); }
        .eyebrow { color: #e7a52b; font-size: 8pt; font-weight: 800; letter-spacing: 1.7px; text-transform: uppercase; }
        h2 { margin: 5mm 0 0; font-size: 30pt; line-height: 1.03; letter-spacing: -1.6px; }
        .intro { max-width: 150mm; margin-top: 6mm; color: #a7adb4; font-size: 10.5pt; line-height: 1.6; }
        .services { display: grid; grid-template-columns: 1fr 1fr; gap: 1px; margin-top: 12mm; background: rgba(243,240,232,.16); }
        .service { min-height: 35mm; padding: 6mm; background: #11151a; }
        .service-top { display: flex; align-items: center; justify-content: space-between; }
        .service h3 { margin: 5mm 0 0; font-size: 14pt; line-height: 1.2; letter-spacing: -.3px; }
        .service p { margin: 3mm 0 0; color: #a7adb4; font-size: 8.5pt; line-height: 1.5; }
        .process { display: grid; grid-template-columns: repeat(4,1fr); gap: 1px; margin-top: 12mm; background: rgba(243,240,232,.16); }
        .step { padding: 5mm; min-height: 27mm; background: #11151a; }
        .step strong { display: block; margin-top: 4mm; font-size: 10.5pt; }
        .contact { display: grid; grid-template-columns: 1fr 1fr; gap: 8mm; margin-top: 12mm; padding: 8mm; color: #0b0d0f; background: #e7a52b; }
        .contact h3 { margin: 0; font-size: 18pt; letter-spacing: -.6px; }
        .contact p { margin: 2.5mm 0 0; font-size: 9pt; line-height: 1.6; }
        .dark .footer { color: #7f868d; }
      </style>
    </head>
    <body>
      <section class="page">
        <div class="grid"></div>
        <div class="content">
          <div class="brand">
            <img alt="MRH" src="data:image/jpeg;base64,${logo}" />
            <div>
              <div class="brand-name">M/s Md. Rakib Hasan</div>
              <div class="tag">Contractor • Supplier • Auctioneer</div>
            </div>
          </div>
          <div class="rule"></div>
          <h1>Disciplined delivery.<br />Practical coordination.</h1>
          <p class="lead">A Bangladesh-based contracting, supply and auction enterprise supporting institutional, government and commercial requirements with clear planning, responsible execution and dependable follow-through.</p>
          <div class="cover-meta">
            <div><span class="number">01 / BASE</span><strong>Dhaka,<br />Bangladesh</strong></div>
            <div><span class="number">02 / REACH</span><strong>Nationwide<br />capability</strong></div>
            <div><span class="number">03 / FOCUS</span><strong>Quality, time<br />& accountability</strong></div>
          </div>
        </div>
        <div class="footer"><span>COMPANY PROFILE / 2026</span><span>01</span></div>
      </section>

      <section class="page dark">
        <div class="grid"></div>
        <div class="content">
          <div class="eyebrow">Core Capabilities</div>
          <h2>One coordinated partner.<br />Six practical service areas.</h2>
          <p class="intro">MRH brings field coordination, procurement discipline and clear communication together across each assignment.</p>
          <div class="services">
            <div class="service"><div class="service-top"><span class="number">01</span><span>BUILD</span></div><h3>Construction & Civil Works</h3><p>Site mobilization, civil works, trade coordination and handover support.</p></div>
            <div class="service"><div class="service-top"><span class="number">02</span><span>CONNECT</span></div><h3>Infrastructure Development</h3><p>Road, drainage, utility, structural and site-development coordination.</p></div>
            <div class="service"><div class="service-top"><span class="number">03</span><span>SUPPLY</span></div><h3>Supply & Procurement</h3><p>Vendor sourcing, specification matching, inspection and logistics.</p></div>
            <div class="service"><div class="service-top"><span class="number">04</span><span>REALIZE</span></div><h3>Auctioneering & Asset Disposal</h3><p>Asset lots, bidder communication, site logistics and close-out records.</p></div>
            <div class="service"><div class="service-top"><span class="number">05</span><span>SUPPORT</span></div><h3>Event & Project Support</h3><p>Vendors, temporary facilities, schedules and on-site coordination.</p></div>
            <div class="service"><div class="service-top"><span class="number">06</span><span>RESPOND</span></div><h3>CSR & Community Initiatives</h3><p>Needs planning, responsible sourcing and respectful local participation.</p></div>
          </div>
          <div class="process">
            <div class="step"><span class="number">01</span><strong>Understand</strong></div>
            <div class="step"><span class="number">02</span><strong>Plan</strong></div>
            <div class="step"><span class="number">03</span><strong>Coordinate</strong></div>
            <div class="step"><span class="number">04</span><strong>Deliver</strong></div>
          </div>
          <div class="contact">
            <div><h3>Start a conversation.</h3><p>Share your scope, location, target date and key requirements for a practical next step.</p></div>
            <div><p><strong>+880 1711-270825</strong><br />msmdrakibhasan1992@gmail.com<br />House 320, Road 21, DOHS, Mohakhali, Dhaka</p></div>
          </div>
        </div>
        <div class="footer"><span>MSMDRAKIBHASAN.COM</span><span>02</span></div>
      </section>
    </body>
  </html>`,
  { waitUntil: "load" },
);

await page.pdf({
  path: outputPath,
  format: "A4",
  printBackground: true,
  margin: { top: 0, right: 0, bottom: 0, left: 0 },
});

await browser.close();
console.log(`Generated ${outputPath}`);
