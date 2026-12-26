import express from "express";
import { readFile } from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";

const app = express();
const PORT = process.env.PORT || 3000;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function serveHtml(fileName, res) {
  try {
    const filePath = path.join(__dirname, "public", fileName);
    const content = await readFile(filePath, "utf-8");
    res.status(200).type("text/html").send(content);
  } catch (err) {
    console.error(`Error reading ${fileName}:`, err.message);
    res.status(500).type("text/plain").send("Internal Server Error");
  }
}

app.get("/", (req, res) => serveHtml("index.html", res));
app.get("/about", (req, res) => serveHtml("about.html", res));
app.get("/contact", (req, res) => serveHtml("contact.html", res));

app.use((req, res) => {
  res.status(404).type("text/plain").send("Page not found");
});

app.listen(PORT, () => {
  console.log(`Express HTML server running at http://localhost:${PORT}`);
});
