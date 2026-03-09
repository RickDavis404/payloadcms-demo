---
paths:
  - "src/app/**"
  - "src/endpoints/**"
---

# Payload CMS Queries

## Query Operators

```typescript
{ color: { equals: 'blue' } }
{ status: { not_equals: 'draft' } }
{ price: { greater_than: 100 } }
{ title: { contains: 'payload' } }
{ description: { like: 'cms headless' } }
{ category: { in: ['tech', 'news'] } }
{ image: { exists: true } }
{ location: { near: [10, 20, 5000] } } // [lng, lat, maxDistance]
```

## AND/OR Logic

```typescript
{
  or: [
    { color: { equals: 'mint' } },
    {
      and: [
        { color: { equals: 'white' } },
        { featured: { equals: false } },
      ],
    },
  ],
}
```

## Nested Properties

```typescript
{
  'author.role': { equals: 'editor' },
  'meta.featured': { exists: true },
}
```

## Local API

```typescript
const posts = await payload.find({
  collection: 'posts',
  where: { status: { equals: 'published' } },
  depth: 2,
  limit: 10,
  page: 1,
  sort: '-createdAt',
  select: { title: true, author: true },
})

const post = await payload.findByID({ collection: 'posts', id: '123', depth: 2 })

await payload.create({ collection: 'posts', data: { title: 'New Post' } })
await payload.update({ collection: 'posts', id: '123', data: { status: 'published' } })
await payload.delete({ collection: 'posts', id: '123' })
```

## Access Control in Local API

**CRITICAL**: Local API bypasses access control by default (`overrideAccess: true`).

```typescript
// WRONG: User is passed but access control is bypassed
const posts = await payload.find({
  collection: 'posts',
  user: currentUser,
})

// CORRECT: Respects user's access control permissions
const posts = await payload.find({
  collection: 'posts',
  user: currentUser,
  overrideAccess: false,
})
```

## REST API Endpoints

```
GET    /api/{collection}           - Find documents
GET    /api/{collection}/{id}      - Find by ID
POST   /api/{collection}           - Create
PATCH  /api/{collection}/{id}      - Update
DELETE /api/{collection}/{id}      - Delete
GET    /api/{collection}/count     - Count documents
GET    /api/globals/{slug}         - Get global
POST   /api/globals/{slug}         - Update global
```

## Performance Best Practices

- Set `maxDepth` on relationships to prevent over-fetching
- Use `select` to limit returned fields
- Index frequently queried fields
- Use `virtual` fields for computed data
- Cache expensive operations in hook `context`
