---
paths:
  - "src/collections/**"
  - "src/fields/**"
---

# Payload CMS Fields

## Common Field Patterns

```typescript
// Auto-generate slugs
import { slugField } from 'payload'
slugField({ fieldToUse: 'title' })

// Relationship with filtering
{
  name: 'category',
  type: 'relationship',
  relationTo: 'categories',
  filterOptions: { active: { equals: true } },
}

// Conditional field
{
  name: 'featuredImage',
  type: 'upload',
  relationTo: 'media',
  admin: {
    condition: (data) => data.featured === true,
  },
}

// Virtual field
{
  name: 'fullName',
  type: 'text',
  virtual: true,
  hooks: {
    afterRead: [({ siblingData }) => `${siblingData.firstName} ${siblingData.lastName}`],
  },
}
```

## Key Field Types

- **text/textarea/email/number** - Basic data fields
- **richText** - Lexical editor with configurable features
- **relationship** - References to other collections (single, hasMany, polymorphic)
- **upload** - File upload referencing upload collections
- **select** - Single or multi-select options
- **array** - Repeatable field groups
- **blocks** - Named, typed content blocks
- **group** - Named field groups
- **tabs** - Tabbed field organization
- **point** - Geolocation coordinates
- **join** - Reverse relationships
- **ui** - Presentational-only custom components

## Blocks

```typescript
import type { Block } from 'payload'

const HeroBlock: Block = {
  slug: 'hero',
  interfaceName: 'HeroBlock',
  fields: [
    { name: 'heading', type: 'text', required: true },
    { name: 'background', type: 'upload', relationTo: 'media' },
  ],
}

{
  name: 'layout',
  type: 'blocks',
  blocks: [HeroBlock, ContentBlock],
}
```

## Validation

```typescript
{
  name: 'email',
  type: 'email',
  validate: (value, { operation, data, siblingData }) => {
    if (operation === 'create' && !value) {
      return 'Email is required'
    }
    return true
  },
}
```
