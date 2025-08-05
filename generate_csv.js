const fs = require("fs");

// Read the JSON files
const enDictionary = JSON.parse(
  fs.readFileSync("./src/app/dictionaries/en.json", "utf8")
);
const frDictionary = JSON.parse(
  fs.readFileSync("./src/app/dictionaries/fr.json", "utf8")
);
const itDictionary = JSON.parse(
  fs.readFileSync("./src/app/dictionaries/it.json", "utf8")
);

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

// Generate the flattened data from English dictionary
const flattenedData = flattenObject(enDictionary);

// Create CSV content
let csvContent = "key,en,fr,it\n";
flattenedData.forEach((item) => {
  const enValue = item.value;
  const frValue = getNestedValue(frDictionary, item.key) || enValue;
  const itValue = getNestedValue(itDictionary, item.key) || enValue;

  csvContent += `${escapeCsvValue(item.key)},${escapeCsvValue(
    enValue
  )},${escapeCsvValue(frValue)},${escapeCsvValue(itValue)}\n`;
});

// Write to file
fs.writeFileSync("translations.csv", csvContent, "utf8");

console.log("CSV file generated successfully!");
console.log(`Total entries: ${flattenedData.length}`);
console.log("File saved as: translations.csv");
