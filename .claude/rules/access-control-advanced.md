---
paths:
  - "src/access/**"
---

# Advanced Access Control Patterns

Advanced access control patterns including context-aware access, time-based restrictions, factory functions, and production templates.

## Context-Aware Access Patterns

### Locale-Specific Access

```typescript
import type { Access } from 'payload'

export const localeSpecificAccess: Access = ({ req: { user, locale } }) => {
  if (user) return true
  if (locale === 'en') return true
  return false
}
```

## Time-Based Access Patterns

### Recent Records (Last N Days)

```typescript
export const recentRecordsAccess = (days: number): Access => {
  return ({ req: { user } }) => {
    if (!user) return false
    if (user.roles?.includes('admin')) return true

    const cutoff = new Date()
    cutoff.setDate(cutoff.getDate() - days)

    return {
      createdAt: {
        greater_than_equal: cutoff.toISOString(),
      },
    }
  }
}
```

## Factory Functions

### createRoleBasedAccess

```typescript
export function createRoleBasedAccess(roles: string[]): Access {
  return ({ req: { user } }) => {
    if (!user) return false
    return roles.some((role) => user.roles?.includes(role))
  }
}

const adminOrEditor = createRoleBasedAccess(['admin', 'editor'])
```

### createOrgScopedAccess

```typescript
export function createOrgScopedAccess(allowAdmin = true): Access {
  return ({ req: { user } }) => {
    if (!user) return false
    if (allowAdmin && user.roles?.includes('admin')) return true
    return {
      organizationId: { in: user.organizationIds || [] },
    }
  }
}
```

## Performance Considerations

### Avoid Async Operations in Hot Paths

```typescript
// Slow: Multiple sequential async calls
export const slowAccess: Access = async ({ req: { user } }) => {
  const org = await req.payload.findByID({ collection: 'orgs', id: user.orgId })
  const team = await req.payload.findByID({ collection: 'teams', id: user.teamId })
  return org.active && team.active
}

// Fast: Use query constraints or cache in context
export const fastAccess: Access = ({ req: { user, context } }) => {
  if (!context.orgStatus) {
    context.orgStatus = checkOrgStatus(user.orgId)
  }
  return context.orgStatus
}
```

### Avoid N+1 Queries

```typescript
// N+1 Problem: Query per access check
export const n1Access: Access = async ({ req, id }) => {
  const doc = await req.payload.findByID({ collection: 'docs', id })
  return doc.isPublic
}

// Better: Use query constraint to filter at DB level
export const efficientAccess: Access = () => {
  return { isPublic: { equals: true } }
}
```

## Best Practices

1. **Default Deny**: Start with restrictive access, gradually add permissions
2. **Cache Wisely**: Use `req.context` for expensive operations
3. **Use Query Constraints**: Let database filter rather than loading all records
4. **Index Query Fields**: Ensure fields in query constraints are indexed
5. **Handle Errors Gracefully**: Access functions should return `false` on error, not throw
6. **Test Local API**: Remember to set `overrideAccess: false` when testing
