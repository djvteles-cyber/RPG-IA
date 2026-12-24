const fs = require("node:fs");
const http = require("node:http");
const path = require("node:path");
const { chromium } = require("playwright");

const root = path.resolve(__dirname, "..");
const mime = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".svg": "image/svg+xml"
};

function createServer() {
  return http.createServer((request, response) => {
    let pathname;
    try {
      pathname = decodeURIComponent(new URL(request.url, "http://localhost").pathname);
    } catch {
      response.writeHead(400).end("Bad request");
      return;
    }
    const relative = pathname === "/" ? "index.html" : pathname.slice(1);
    const file = path.resolve(root, relative);
    if (file !== root && !file.startsWith(root + path.sep)) {
      response.writeHead(403).end("Forbidden");
      return;
    }
    fs.readFile(file, (error, content) => {
      if (error) {
        response.writeHead(error.code === "ENOENT" ? 404 : 500).end("Not found");
        return;
      }
      response.writeHead(200, {
        "Content-Type": mime[path.extname(file)] || "application/octet-stream",
        "Cache-Control": "no-store"
      });
      response.end(content);
    });
  });
}

async function runViewport(browser, url, label, viewport) {
  const context = await browser.newContext({ viewport });
  const page = await context.newPage();
  const confirmationDialogs = [];
  page.on("dialog", async dialog => {
    confirmationDialogs.push(dialog.message());
    await dialog.accept();
  });
  const runtimeErrors = [];
  page.on("pageerror", error => runtimeErrors.push(error.stack || error.message));
  page.on("console", message => {
    if (message.type() === "error") runtimeErrors.push(message.text());
  });
  try {
    await page.goto(url, { waitUntil: "networkidle", timeout: 30000 });
    await page.addScriptTag({ path: path.join(__dirname, "browser-smoke.js") });
    await page.waitForFunction(
      () => document.title.startsWith("ALTERION Browser Test —"),
      null,
      { timeout: 45000 }
    );
    const title = await page.title();
    const report = await page.locator("#alterion-browser-test").innerText();
    process.stdout.write("\n===== " + label + " =====\n" + report + "\n");
    if (!title.endsWith("PASSOU")) {
      throw new Error(label + " browser smoke failed.\n" + report);
    }
    if (!confirmationDialogs.some(message => /CONFIRMAR ESCOLHA DEFINITIVA/.test(message) && /não poderá ser desfeita/.test(message))) {
      throw new Error(label + " did not display the permanent-choice confirmation dialog.");
    }
    if (runtimeErrors.length) {
      throw new Error(label + " browser runtime errors:\n" + runtimeErrors.join("\n"));
    }
  } finally {
    await context.close();
  }
}

(async () => {
  const server = createServer();
  await new Promise((resolve, reject) => {
    server.once("error", reject);
    server.listen(0, "127.0.0.1", resolve);
  });
  const address = server.address();
  const url = "http://127.0.0.1:" + address.port + "/";
  let browser;
  try {
    browser = await chromium.launch({ headless: true, args: ["--no-sandbox"] });
    await runViewport(browser, url, "Desktop 1440×900", { width: 1440, height: 900 });
    await runViewport(browser, url, "Mobile 390×844", { width: 390, height: 844 });
    await runViewport(browser, url, "Tablet 820×1180", { width: 820, height: 1180 });
  } finally {
    if (browser) await browser.close();
    await new Promise(resolve => server.close(resolve));
  }
})().catch(error => {
  console.error(error.stack || error);
  process.exitCode = 1;
});
