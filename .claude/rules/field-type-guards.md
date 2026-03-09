---
paths:
  - "src/collections/**"
  - "src/fields/**"
  - "src/plugins/**"
---

# Payload Field Type Guards

Type guards for runtime field type checking and safe type narrowing.

## Most Common Guards

### fieldAffectsData

**Most commonly used guard.** Checks if field stores data (has name and is not UI-only).

```typescript
import { fieldAffectsData } from 'payload'

const dataFields = fields.filter(fieldAffectsData)
```

### fieldHasSubFields

Checks if field contains nested fields (group, array, row, or collapsible).

```typescript
import { fieldHasSubFields } from 'payload'

function traverseFields(fields: Field[]): void {
  fields.forEach((field) => {
    if (fieldHasSubFields(field)) {
      traverseFields(field.fields)
    }
  })
}
```

## Common Patterns

### Recursive Field Traversal

```typescript
import { fieldAffectsData, fieldHasSubFields } from 'payload'

function traverseFields(fields: Field[], callback: (field: Field) => void) {
  fields.forEach((field) => {
    if (fieldAffectsData(field)) callback(field)
    if (fieldHasSubFields(field)) traverseFields(field.fields, callback)
  })
}
```

## All Available Guards

| Type Guard                  | Checks For                        |
| --------------------------- | --------------------------------- |
| `fieldAffectsData`          | Field stores data (has name)      |
| `fieldHasSubFields`         | Field contains nested fields      |
| `fieldIsArrayType`          | Field is array type               |
| `fieldIsBlockType`          | Field is blocks type              |
| `fieldIsGroupType`          | Field is group type               |
| `fieldSupportsMany`         | Field can have multiple values    |
| `fieldHasMaxDepth`          | Field supports depth control      |
| `fieldIsPresentationalOnly` | Field is UI-only                  |
| `fieldIsSidebar`            | Field positioned in sidebar       |
| `fieldIsID`                 | Field name is 'id'                |
| `fieldIsHiddenOrDisabled`   | Field is hidden or disabled       |
| `fieldShouldBeLocalized`    | Field needs localization          |
| `fieldIsVirtual`            | Field is virtual                  |
| `tabHasName`                | Tab is named (stores data)        |
| `optionIsObject`            | Option is `{label, value}`        |
| `optionsAreObjects`         | All options are objects            |
| `valueIsValueWithRelation`  | Value is polymorphic relationship |
