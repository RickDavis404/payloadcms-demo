---
paths:
  - "src/components/**"
  - "src/app/(payload)/**"
---

# Custom Components in Payload CMS

## Component Types

1. **Root Components** - Affect the Admin Panel globally (logo, nav, header)
2. **Collection Components** - Specific to collection views
3. **Global Components** - Specific to global document views
4. **Field Components** - Custom field UI and cells

## Defining Custom Components

### Component Paths

Components are defined using file paths (not direct imports) to keep the config lightweight and Node.js compatible.

```typescript
import { buildConfig } from 'payload'

export default buildConfig({
  admin: {
    components: {
      logout: {
        Button: '/src/components/Logout#MyComponent', // Named export
      },
      Nav: '/src/components/Nav', // Default export
    },
  },
})
```

**Component Path Rules:**

1. Paths are relative to project root (or `config.admin.importMap.baseDir`)
2. For **named exports**: append `#ExportName` or use `exportName` property
3. For **default exports**: no suffix needed
4. File extensions can be omitted

## Server vs Client Components

**All components are React Server Components by default.**

### Server Components (Default)

```tsx
import React from 'react'
import type { Payload } from 'payload'

async function MyServerComponent({ payload }: { payload: Payload }) {
  const page = await payload.findByID({ collection: 'pages', id: '123' })
  return <p>{page.title}</p>
}
```

### Client Components

Use the `'use client'` directive for interactivity, hooks, state, etc.

```tsx
'use client'
import React, { useState } from 'react'

export function MyClientComponent() {
  const [count, setCount] = useState(0)
  return <button onClick={() => setCount(count + 1)}>Clicked {count} times</button>
}
```

**Important:** Client Components cannot receive non-serializable props (functions, class instances, etc.).

## Using Hooks

```tsx
'use client'
import {
  useAuth,         // Current user
  useConfig,       // Payload config (client-safe)
  useDocumentInfo, // Current document info (id, slug, etc.)
  useField,        // Field value and setValue
  useForm,         // Form state and dispatch
  useFormFields,   // Multiple field values (optimized)
  useLocale,       // Current locale
  useTranslation,  // i18n translations
  usePayload,      // Local API methods
} from '@payloadcms/ui'
```

**Important:** These hooks only work in Client Components within the Admin Panel context.

## Field Components

### Field Component (Edit View)

```tsx
'use client'
import { useField } from '@payloadcms/ui'
import type { SelectFieldClientComponent } from 'payload'

export const StatusField: SelectFieldClientComponent = ({ path, field }) => {
  const { value, setValue } = useField({ path })
  return (
    <div>
      <label>{field.label}</label>
      <select value={value} onChange={(e) => setValue(e.target.value)}>
        {field.options.map((option) => (
          <option key={option.value} value={option.value}>{option.label}</option>
        ))}
      </select>
    </div>
  )
}
```

## Performance Best Practices

1. **Minimize Client Bundle Size**: In frontend code, use specific import paths (`@payloadcms/ui/elements/Button`)
2. **Optimize Re-renders**: Use `useFormFields` instead of `useForm` for specific field changes
3. **Use Server Components When Possible**: No JavaScript sent to client
4. **Regenerate importmap**: Run `payload generate:importmap` after component/plugin changes

## Import Map

Payload generates an import map at `app/(payload)/admin/importMap.js` that resolves all component paths.

Regenerate manually: `payload generate:importmap`
