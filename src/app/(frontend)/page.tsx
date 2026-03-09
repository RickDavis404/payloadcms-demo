import configPromise from '@payload-config'
import { getPayload } from 'payload'
import { redirect } from 'next/navigation'

export default async function RootPage() {
  const payload = await getPayload({ config: configPromise })

  const tenants = await payload.find({
    collection: 'tenants',
    limit: 1,
    sort: 'name',
  })

  if (tenants.docs.length > 0) {
    redirect(`/${tenants.docs[0].slug}`)
  }

  return <div>No tenants configured.</div>
}
