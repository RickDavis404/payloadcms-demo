import type { User } from '@/payload-types'

export const isSuperAdmin = (user: User | null | undefined): boolean => {
  return Boolean(user?.roles?.includes('super-admin'))
}
