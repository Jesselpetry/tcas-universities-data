/**
 * scraper.js
 * Script to scrape university data from TCAS and related sources.
 *
 * Usage:
 *   node scripts/scraper.js
 *
 * Output:
 *   data/raw_data.json
 *
 * Dependencies:
 *   npm install axios cheerio
 */

const fs = require("fs");
const path = require("path");
const axios = require("axios");
const cheerio = require("cheerio");

const OUTPUT_PATH = path.join(__dirname, "../data/raw_data.json");

// List of university URLs to scrape (update as needed)
const UNIVERSITY_SOURCES = [
  { name: "จุฬาลงกรณ์มหาวิทยาลัย", url: "https://www.chula.ac.th" },
  { name: "มหาวิทยาลัยมหิดล", url: "https://www.mahidol.ac.th" },
  { name: "มหาวิทยาลัยธรรมศาสตร์", url: "https://www.tu.ac.th" },
  { name: "มหาวิทยาลัยเกษตรศาสตร์", url: "https://www.ku.ac.th" },
  { name: "มหาวิทยาลัยขอนแก่น", url: "https://www.kku.ac.th" },
  { name: "มหาวิทยาลัยเชียงใหม่", url: "https://www.cmu.ac.th" },
];

/**
 * Scrapes faculty and program data from a university page.
 * @param {string} name - Thai name of the university
 * @param {string} url  - URL to the university homepage
 * @returns {Promise<object>} Raw university data object
 */
async function scrapeUniversity(name, url) {
  try {
    const response = await axios.get(url, { timeout: 10000 });
    const $ = cheerio.load(response.data);

    // NOTE: Selectors below are placeholders.
    // Update them to match the actual DOM structure of each university website.
    const faculties = [];
    $(".faculty-item").each((_, el) => {
      const facName = $(el).find(".faculty-name").text().trim();
      const programs = [];
      $(el)
        .find(".program-item")
        .each((_, prog) => {
          programs.push($(prog).text().trim());
        });
      if (facName) {
        faculties.push({ fac_name: facName, dept: programs });
      }
    });

    return {
      university_name: name,
      url,
      fac: faculties,
    };
  } catch (err) {
    console.warn(`[WARN] Could not scrape ${name}: ${err.message}`);
    return { university_name: name, url, fac: [] };
  }
}

async function main() {
  console.log("Starting scraper...");
  const results = [];

  for (const source of UNIVERSITY_SOURCES) {
    console.log(`Scraping: ${source.name}`);
    const data = await scrapeUniversity(source.name, source.url);
    results.push(data);
  }

  fs.mkdirSync(path.dirname(OUTPUT_PATH), { recursive: true });
  fs.writeFileSync(OUTPUT_PATH, JSON.stringify(results, null, 2), "utf8");
  console.log(`\nDone! Raw data saved to ${OUTPUT_PATH}`);
}

main();
