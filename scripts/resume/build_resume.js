// Renders scripts/resume/resume.html to public/resume.pdf (A4, real selectable text for ATS).
// Run: node scripts/resume/build_resume.js
const path = require("path");
const { chromium } = require("playwright");

(async () => {
  const html = path.join(__dirname, "resume.html");
  const out = path.join(__dirname, "..", "..", "public", "resume.pdf");
  let browser;
  try {
    browser = await chromium.launch();
  } catch {
    browser = await chromium.launch({ channel: "msedge" }); // fall back to installed Edge
  }
  const page = await browser.newPage();
  await page.goto("file:///" + html.replace(/\\/g, "/"));
  await page.pdf({ path: out, format: "A4", printBackground: true, preferCSSPageSize: true, tagged: true, outline: true });
  await browser.close();
  console.log("Wrote", out);
})();
