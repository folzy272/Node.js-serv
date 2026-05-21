import http from "http";
import { readFile } from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";

const PORT = 3000;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const routes = {
  "/home": "home.html",
  "/contact": "contact.html"
};

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);
  const pathname = url.pathname;

  if (!routes[pathname]) {
    res.writeHead(404, { "Content-Type": "text/html; charset=utf-8" });
    res.end("<h1>404</h1><p>Сторінку не знайдено</p>");
    return;
  }

  try {
    const filePath = path.join(__dirname, "pages", routes[pathname]);
    const content = await readFile(filePath, "utf-8");

    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    res.end(content);
  } catch (error) {
    res.writeHead(500, { "Content-Type": "text/html; charset=utf-8" });
    res.end("<h1>500</h1><p>Помилка сервера</p>");
  }
});

server.listen(PORT, () => {
  console.log(`Сервер запущено: http://localhost:${PORT}/home`);
});