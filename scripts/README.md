# Translation Scripts

This folder contains utility scripts for managing translations in the Intersivil Headless project.

## Scripts

### 1. `generate_csv.js`

**Purpose**: Converts individual language JSON files to a single CSV file for easy editing.

**Usage**:

```bash
node src/custom/scripts/generate_csv.js
```

**Input**: Reads from `src/app/dictionaries/` folder:

- `en.json` (English)
- `de.json` (German)
- `dk.json` (Danish)
- `fi.json` (Finnish)
- `no.json` (Norwegian)
- `sv.json` (Swedish)

**Output**: Creates `translations.csv` in the project root with all translations in a tabular format.

### 2. `generate_language_files.js`

**Purpose**: Converts the CSV file back to individual language JSON files.

**Usage**:

```bash
node src/custom/scripts/generate_language_files.js
```

**Input**: Reads `translations.csv` from the project root.

**Output**: Creates individual JSON files in `src/app/dictionaries/` using the language codes from the CSV header:

- `en_GB.json` (English)
- `de_DE.json` (German)
- `da_DK.json` (Danish)
- `fi_FI.json` (Finnish)
- `nb_NO.json` (Norwegian)
- `sv_SE.json` (Swedish)

## Workflow

1. **For editing translations**:

   - Run `generate_csv.js` to create a CSV file
   - Edit the CSV file in a spreadsheet application
   - Run `generate_language_files.js` to convert back to JSON files

2. **For adding new translations**:
   - Add new keys to the CSV file
   - Run `generate_language_files.js` to update all language files

## Language Code Mapping

The scripts use the language codes directly from the CSV header row (excluding the first column):

| Language Code | Language  |
| ------------- | --------- |
| en_GB         | English   |
| de_DE         | German    |
| da_DK         | Danish    |
| fi_FI         | Finnish   |
| nb_NO         | Norwegian |
| sv_SE         | Swedish   |

## File Structure

The generated JSON files maintain a nested structure based on dot notation:

- `general.categories` becomes `{ "general": { "categories": "value" } }`
- `products.cart` becomes `{ "products": { "cart": "value" } }`

This structure makes it easy to organize translations by feature or component.
