import type { CollectionConfig } from 'payload'
import { isSuperAdmin } from '../../access/isSuperAdmin'

export const Tenants: CollectionConfig = {
  slug: 'tenants',
  access: {
    create: ({ req }) => isSuperAdmin(req.user),
    delete: ({ req }) => isSuperAdmin(req.user),
    read: () => true,
    update: ({ req }) => isSuperAdmin(req.user),
  },
  admin: {
    useAsTitle: 'name',
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      required: true,
    },
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
      index: true,
      admin: {
        description: 'Used in URLs to identify this tenant (e.g. "gold", "silver")',
      },
    },
    {
      name: 'domain',
      type: 'text',
      index: true,
      admin: {
        description: 'Optional domain for domain-based tenant routing (e.g. "gold.localhost")',
      },
    },
    {
      name: 'allowPublicRead',
      type: 'checkbox',
      defaultValue: false,
      admin: {
        description: 'If enabled, unauthenticated users can read content from this tenant',
        position: 'sidebar',
      },
    },
  ],
}
