---
paths:
  - "src/plugins/**"
---

# Payload Plugin Development

## Plugin Architecture

Plugins are functions that receive configuration options and return a function that transforms the Payload config:

```typescript
import type { Config, Plugin } from 'payload'

interface MyPluginConfig {
  enabled?: boolean
  collections?: string[]
}

export const myPlugin =
  (options: MyPluginConfig): Plugin =>
  (config: Config): Config => ({
    ...config,
    // Transform config here
  })
```

**Key Pattern:** Double arrow function (currying) — first accepts plugin options, second transforms config.

## Adding Fields to Collections

```typescript
export const seoPlugin =
  (options: { collections?: string[] }): Plugin =>
  (config: Config): Config => ({
    ...config,
    collections: config.collections?.map((collection) => {
      if (options.collections?.includes(collection.slug)) {
        return {
          ...collection,
          fields: [...(collection.fields || []), ...seoFields],
        }
      }
      return collection
    }),
  })
```

## Adding New Collections

```typescript
export const redirectsPlugin =
  (options: { overrides?: Partial<CollectionConfig> }): Plugin =>
  (config: Config): Config => ({
    ...config,
    collections: [...(config.collections || []), redirectsCollection],
  })
```

## Best Practices

### Preserve Existing Config

```typescript
// Good
collections: [...(config.collections || []), newCollection]

// Bad
collections: [newCollection]
```

### Respect User Overrides

```typescript
const collection: CollectionConfig = {
  slug: 'redirects',
  fields: defaultFields,
  ...options.overrides, // User overrides last
}
```

### Hook Composition

```typescript
hooks: {
  ...collection.hooks,
  afterChange: [
    myHook,
    ...(collection.hooks?.afterChange || []),
  ],
}
```

### onInit Hook

```typescript
config.onInit = async (payload) => {
  // IMPORTANT: Call existing onInit first
  if (incomingOnInit) await incomingOnInit(payload)
  // Plugin initialization...
}
```
