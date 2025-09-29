import fs from "fs";
import { fileURLToPath } from "url";
import path from "path";

// Get the directory of the current script
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Function to get all dictionary files dynamically
function getDictionaryFiles() {
  const dictionariesDir = path.join(__dirname, "../src/app/dictionaries");
  const files = fs.readdirSync(dictionariesDir);

  // Filter for JSON files and exclude fallback.json
  const jsonFiles = files
    .filter((file) => file.endsWith(".json") && file !== "fallback.json")
    .sort(); // Sort alphabetically for consistent ordering

  return jsonFiles;
}

// Function to read a dictionary file
function readDictionary(filename) {
  const filePath = path.join(__dirname, "../src/app/dictionaries", filename);
  try {
    return JSON.parse(fs.readFileSync(filePath, "utf8"));
  } catch (error) {
    console.error(`Error reading ${filename}:`, error.message);
    return {};
  }
}

// Get all dictionary files dynamically
const dictionaryFiles = getDictionaryFiles();
console.log("Found dictionary files:", dictionaryFiles);

// Read all dictionaries
const dictionaries = {};
dictionaryFiles.forEach((filename) => {
  const locale = filename.replace(".json", "");
  dictionaries[locale] = readDictionary(filename);
});

// Function to flatten nested objects and create key-value pairs
function flattenObject(obj, prefix = "") {
  const result = [];

  for (const key in obj) {
    if (obj.hasOwnProperty(key)) {
      const newKey = prefix ? `${prefix}.${key}` : key;

      if (
        typeof obj[key] === "object" &&
        obj[key] !== null &&
        !Array.isArray(obj[key])
      ) {
        // Recursively flatten nested objects
        result.push(...flattenObject(obj[key], newKey));
      } else {
        // Add the key-value pair
        result.push({
          key: newKey,
          value: obj[key],
        });
      }
    }
  }

  return result;
}

// Function to get value from nested object using dot notation
function getNestedValue(obj, path) {
  return path.split(".").reduce((current, key) => {
    return current && current[key] !== undefined ? current[key] : null;
  }, obj);
}

// Function to escape CSV values
function escapeCsvValue(value) {
  if (typeof value === "string") {
    // Escape quotes and wrap in quotes if contains comma, newline, or quote
    const escaped = value.replace(/"/g, '""');
    if (
      escaped.includes(",") ||
      escaped.includes("\n") ||
      escaped.includes('"')
    ) {
      return `"${escaped}"`;
    }
    return escaped;
  }
  return value;
}

// Get the first dictionary as the base (for keys)
const baseLocale = Object.keys(dictionaries)[0];
const baseDictionary = dictionaries[baseLocale];

// Generate the flattened data from base dictionary
const flattenedData = flattenObject(baseDictionary);

// Create CSV content with dynamic headers
const locales = Object.keys(dictionaries);
let csvContent = `key,${locales.join(",")}\n`;

flattenedData.forEach((item) => {
  const baseValue = item.value;

  // Get values from all locales, fallback to base value if not found
  const values = locales.map((locale) => {
    const value = getNestedValue(dictionaries[locale], item.key);
    return value || baseValue;
  });

  csvContent += `${escapeCsvValue(item.key)},${values
    .map((value) => escapeCsvValue(value))
    .join(",")}\n`;
});

// Write to file
fs.writeFileSync("../translations.csv", csvContent, "utf8");

console.log("CSV file generated successfully!");
console.log(`Total entries: ${flattenedData.length}`);
console.log(`Locales included: ${locales.join(", ")}`);
console.log("File saved as: translations.csv");
