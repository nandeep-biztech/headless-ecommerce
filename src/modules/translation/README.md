# Translation Module

A comprehensive, plugin-like translation management system for Next.js applications.

## 📁 Module Structure

```
src/modules/translation/
├── api/                          # API endpoints
│   └── dictionary/
│       ├── [locale]/route.ts     # Dictionary API
│       └── cache/route.ts        # Cache management API
├── core/
│   └── TranslationModule.ts      # Core translation logic
├── types/
│   └── index.ts                  # TypeScript definitions
├── utils/
├── config.ts                     # Module configuration
├── index.ts                      # Main entry point
└── README.md                     # This documentation
```

## 🚀 Quick Start

### Basic Usage

```typescript
import { TranslationModule } from "@/modules/translation";

// Get dictionary for a locale
const dictionary = await TranslationModule.getDictionary("en");
console.log(dictionary.general.home); // "Home"
```

## 🔧 Core Features

### TranslationModule Class

The main class providing all translation functionality:

```typescript
// Get dictionary
const dict = await TranslationModule.getDictionary("en");

// Cache management
TranslationModule.clearCache("en");
TranslationModule.clearCache(); // Clear all

// Force refresh
const fresh = await TranslationModule.forceRefresh("en");

// Update dictionaries
await TranslationModule.updateDictionaries({
  en: { general: { home: "Home" } },
});

// Get available locales
const locales = await TranslationModule.getAvailableLocales();

// Check if dictionary exists
const exists = await TranslationModule.hasDictionary("fr");

// Get cache statistics
const stats = TranslationModule.getCacheStats();
```

## 🌐 API Endpoints

### Get Dictionary

```
GET /api/dictionary/{locale}
```

**Response:**

```json
{
  "general": {
    "home": "Home",
    "categories": "Categories"
  }
}
```

### Cache Management

```
GET /api/dictionary/cache          # Get cache statistics
DELETE /api/dictionary/cache       # Clear all cache
DELETE /api/dictionary/cache       # Clear specific locale
Body: { "locale": "en" }
```

**Cache Stats Response:**

```json
{
  "success": true,
  "stats": {
    "size": 2,
    "locales": ["en", "fr"],
    "oldestEntry": 1703123456789,
    "newestEntry": 1703123456789
  }
}
```

## ⚙️ Configuration

### Environment Variables

```bash
# Cache duration in milliseconds
TRANSLATION_CACHE_DURATION=86400000

# Enable/disable logging
TRANSLATION_LOGGING=true
```

### Configuration Object

```typescript
import { getTranslationConfig } from "@/modules/translation/config";

const config = getTranslationConfig();
console.log(config.cacheDuration); // 86400000
```

## 🔄 Migration from Old System

### Old Way (Still Works)

```typescript
import { getDictionary } from "@/utils/translation";
const dict = await getDictionary("en");
```

### New Way (Recommended)

```typescript
import { TranslationModule } from "@/modules/translation";
const dict = await TranslationModule.getDictionary("en");
```

## 🛠️ Advanced Usage

### Custom Translation Loading

```typescript
import { TranslationModule } from "@/modules/translation";

// Load multiple dictionaries
const [enDict, frDict] = await Promise.all([
  TranslationModule.getDictionary("en"),
  TranslationModule.getDictionary("fr"),
]);

// Update dictionaries programmatically
await TranslationModule.updateDictionaries({
  en: { custom: { key: "value" } },
  fr: { custom: { key: "valeur" } },
});
```

### Error Handling

```typescript
import { getDictionaryWithFallback } from "@/modules/translation";

try {
  const dict = await getDictionaryWithFallback("unknown", "en");
  // Will fallback to English if unknown locale fails
} catch (error) {
  console.error("Translation loading failed:", error);
}
```

### Cache Management

```typescript
import { TranslationModule } from "@/modules/translation";

// Monitor cache usage
const stats = TranslationModule.getCacheStats();
console.log(`Cached ${stats.size} locales: ${stats.locales.join(", ")}`);

// Clear cache when needed
TranslationModule.clearCache("en"); // Clear specific
TranslationModule.clearCache(); // Clear all
```

## 📊 Performance Features

- **Smart Caching**: 24-hour cache with automatic invalidation
- **Fallback System**: Automatic fallback to default locale
- **Lazy Loading**: Dictionaries loaded only when needed
- **Server/Client Support**: Works in both environments
- **Type Safety**: Full TypeScript support

## 🔒 Security Features

- **Secure Access**: Dictionary files not directly accessible via URL
- **API Protection**: All access through controlled API endpoints
- **Input Validation**: Safe dictionary structure validation
- **Error Handling**: Graceful error handling with fallbacks

## 🧪 Testing

```typescript
import { TranslationModule } from "@/modules/translation";

// Test dictionary loading
const dict = await TranslationModule.getDictionary("en");
expect(dict.general.home).toBe("Home");

// Test cache management
TranslationModule.clearCache();
const stats = TranslationModule.getCacheStats();
expect(stats.size).toBe(0);
```

## 📝 Best Practices

1. **Use the module structure**: Import from `@/modules/translation`
2. **Handle errors gracefully**: Use fallback functions
3. **Monitor cache usage**: Check cache statistics regularly
4. **Validate dictionaries**: Use validation functions
5. **Use type safety**: Leverage TypeScript types
6. **Cache appropriately**: Clear cache when updating dictionaries

## 🚀 Production Deployment

The module is production-ready with:

- ✅ Error handling and fallbacks
- ✅ Performance optimization
- ✅ Security measures
- ✅ Type safety
- ✅ Comprehensive logging
- ✅ Cache management
- ✅ API endpoints

## 📚 API Reference

See the TypeScript definitions in `types/index.ts` for complete API reference.
