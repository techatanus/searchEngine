import axios from "axios";
import * as cheerio from "cheerio";

export async function scrapePublicPage(url) {
  const { data } = await axios.get(url, { timeout: 10000 });
  const $ = cheerio.load(data);

  const textContent = $("body").text();

  const name =
    $("meta[property='og:title']").attr("content") ||
    $("title").text() ||
    "Unknown";

  const image = $("meta[property='og:image']").attr("content") || "";
  const bio =
    $("meta[name='description']").attr("content") ||
    $("p").first().text().trim();

  // Extract email, phone, and possible website
  const emailMatch = textContent.match(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i);
  const phoneMatch = textContent.match(/(\+\d{1,3}[-\s]?)?\d{7,12}/);
  const websiteMatch = textContent.match(/https?:\/\/[^\s"'<>]+/);

  return {
    name: name.trim(),
    image,
    bio,
    email: emailMatch ? emailMatch[0] : null,
    phone: phoneMatch ? phoneMatch[0] : null,
    website: websiteMatch ? websiteMatch[0] : url,
    source: url,
  };
}
