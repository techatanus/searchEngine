import pool from "../config/db.js";
import { scrapePublicPage } from "../scrapers/generalScraper.js";

export async function searchPeople(req, res) {
  const q = req.query.q || "";
  const [rows] = await pool.query(
    `SELECT * FROM profiles 
     WHERE name LIKE ? OR email LIKE ? OR phone LIKE ? OR website LIKE ?
     ORDER BY crawled_at DESC LIMIT 20`,
    [`%${q}%`, `%${q}%`, `%${q}%`, `%${q}%`]
  );
  res.json(rows);
}

export async function crawlAndSave(req, res) {
  const { url } = req.body;
  if (!url) return res.status(400).json({ error: "URL required" });

  try {
    const data = await scrapePublicPage(url);
    await pool.query(
      "INSERT INTO profiles (name, image, bio, email, phone, website, source) VALUES (?, ?, ?, ?, ?, ?, ?)",
      [data.name, data.image, data.bio, data.email, data.phone, data.website, url]
    );
    res.json({ success: true, data });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to crawl page" });
  }
}
