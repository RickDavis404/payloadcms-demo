import type { User } from '@/payload-types'
import { extractID } from './extractID'

export const getUserTenantIDs = (user: User | null | undefined): string[] => {
  if (!user?.tenants) return []

  return user.tenants.reduce<string[]>((ids, tenant) => {
    if (tenant?.tenant) {
      ids.push(extractID(tenant.tenant as { id: string } | string))
    }
    return ids
  }, [])
}
