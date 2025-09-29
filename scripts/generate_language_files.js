const fs = require("fs");
const path = require("path");

// Read the CSV file
const csvContent = fs.readFileSync("../translations.csv", "utf8");
const lines = csvContent.split("\n");

// Parse the header to get language codes
const header = lines[0].split(",");
const languages = header.slice(1); // Skip the 'key' column

// Create output directory if it doesn't exist
const outputDir = "../src/app/dictionaries";
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

// Initialize language objects
const languageObjects = {};
languages.forEach((lang) => {
  languageObjects[lang] = {};
});

// Parse each line and populate language objects
for (let i = 1; i < lines.length; i++) {
  const line = lines[i].trim();
  if (!line) continue;

  // Handle CSV parsing with proper escaping for quoted fields
  const values = [];
  let current = "";
  let inQuotes = false;

  for (let j = 0; j < line.length; j++) {
    const char = line[j];
    if (char === '"') {
      inQuotes = !inQuotes;
    } else if (char === "," && !inQuotes) {
      values.push(current);
      current = "";
    } else {
      current += char;
    }
  }
  values.push(current); // Add the last value

  if (values.length < 2) continue; // Skip empty lines

  const key = values[0];
  const translations = values.slice(1);

  // Add translations to each language object
  languages.forEach((lang, index) => {
    if (translations[index] && translations[index].trim()) {
      // Handle nested keys (e.g., "general.categories" -> { general: { categories: "value" } })
      const keyParts = key.split(".");
      let currentLevel = languageObjects[lang];

      for (let k = 0; k < keyParts.length - 1; k++) {
        const part = keyParts[k];
        if (!currentLevel[part]) {
          currentLevel[part] = {};
        }
        currentLevel = currentLevel[part];
      }

      currentLevel[keyParts[keyParts.length - 1]] = translations[index].trim();
    }
  });
}

// Write individual JSON files for each language
languages.forEach((lang) => {
  const filename = `${lang}.json`;
  const filepath = path.join(outputDir, filename);

  fs.writeFileSync(
    filepath,
    JSON.stringify(languageObjects[lang], null, 2),
    "utf8"
  );
  console.log(`Generated: ${filepath}`);
});

console.log(
  `\nGenerated ${languages.length} language files in the '${outputDir}' directory:`
);
languages.forEach((lang) => {
  console.log(`- ${lang}.json`);
});
