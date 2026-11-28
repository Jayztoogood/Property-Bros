const http = require("node:http");
const fs = require("node:fs/promises");
const path = require("node:path");
const { randomUUID } = require("node:crypto");

const ROOT = __dirname;
const DATA_DIR = path.join(ROOT, "data");
const REVIEWS_FILE = path.join(DATA_DIR, "reviews.json");
const PORT = Number(process.env.PORT) || 4173;
const mime = { ".html":"text/html; charset=utf-8", ".css":"text/css; charset=utf-8", ".js":"text/javascript; charset=utf-8", ".svg":"image/svg+xml", ".png":"image/png", ".jpg":"image/jpeg", ".jpeg":"image/jpeg", ".json":"application/json; charset=utf-8" };

async function ensureReviewsFile() {
  await fs.mkdir(DATA_DIR, { recursive: true });
  try { await fs.access(REVIEWS_FILE); } catch { await fs.writeFile(REVIEWS_FILE, "[]\n", "utf8"); }
}
async function readReviews() {
  await ensureReviewsFile();
  try { return JSON.parse(await fs.readFile(REVIEWS_FILE, "utf8")); } catch { return []; }
}
function sendJson(response, status, value) {
  response.writeHead(status, { "Content-Type":"application/json; charset=utf-8", "Cache-Control":"no-store", "X-Content-Type-Options":"nosniff" });
  response.end(JSON.stringify(value));
}
function readBody(request) {
  return new Promise((resolve, reject) => {
    let body = "";
    request.setEncoding("utf8");
    request.on("data", chunk => { body += chunk; if (body.length > 8000) { reject(new Error("Review is too large.")); request.destroy(); } });
    request.on("end", () => { try { resolve(JSON.parse(body)); } catch { reject(new Error("Review data was not valid.")); } });
    request.on("error", reject);
  });
}
const server = http.createServer(async (request, response) => {
  try {
    const url = new URL(request.url, `http://${request.headers.host || "localhost"}`);
    if (url.pathname === "/api/reviews" && request.method === "GET") {
      const service = url.searchParams.get("service");
      if (!["lawn", "wash"].includes(service)) return sendJson(response, 400, { error:"Choose a service." });
      const reviews = (await readReviews()).filter(review => review.service === service).sort((a, b) => b.createdAt.localeCompare(a.createdAt));
      return sendJson(response, 200, { reviews });
    }
    if (url.pathname === "/api/reviews" && request.method === "POST") {
      const body = await readBody(request);
      const service = String(body.service || "");
      const name = String(body.name || "").trim().slice(0, 40);
      const text = String(body.text || "").trim().slice(0, 500);
      const rating = Number(body.rating);
      if (!["lawn", "wash"].includes(service) || name.length < 1 || text.length < 4 || !Number.isInteger(rating) || rating < 1 || rating > 5 || body.consent !== true) {
        return sendJson(response, 400, { error:"Enter a display name, a 1–5 star rating, a review, and agree it will be public." });
      }
      const reviews = await readReviews();
      const review = { id:randomUUID(), service, name, rating, text, createdAt:new Date().toISOString() };
      reviews.push(review);
      await fs.writeFile(REVIEWS_FILE, `${JSON.stringify(reviews, null, 2)}\n`, "utf8");
      return sendJson(response, 201, { review });
    }
    if (request.method !== "GET" && request.method !== "HEAD") return sendJson(response, 405, { error:"Method not allowed." });
    let requestedPath;
    try { requestedPath = decodeURIComponent(url.pathname === "/" ? "/index.html" : url.pathname); }
    catch { return sendJson(response, 400, { error:"Invalid path." }); }
    const fullPath = path.resolve(ROOT, `.${requestedPath}`);
    if (fullPath !== ROOT && !fullPath.startsWith(ROOT + path.sep)) return sendJson(response, 403, { error:"Forbidden." });
    const content = await fs.readFile(fullPath);
    response.writeHead(200, { "Content-Type":mime[path.extname(fullPath).toLowerCase()] || "application/octet-stream", "X-Content-Type-Options":"nosniff" });
    if (request.method === "HEAD") return response.end();
    response.end(content);
  } catch (error) {
    if (!response.headersSent) sendJson(response, error.message.includes("Review is too large") ? 413 : 404, { error:error.message || "Not found." });
    else response.destroy();
  }
});
server.listen(PORT, process.env.HOST || "0.0.0.0", () => console.log(`Property Bros 210 is ready at http://127.0.0.1:${PORT}`));

