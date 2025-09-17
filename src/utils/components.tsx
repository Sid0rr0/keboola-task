import { queryOptions } from '@tanstack/react-query'
import { AppsResponse } from '~/types'

export async function fetchComponents(offset: number, limit: number): Promise<AppsResponse> {
  const res = await fetch(`${process.env.API_URL}/apps?offset=${offset}&limit=${limit}`)

  if (!res.ok) {
    throw new Error(`Failed to fetch components: ${res.status}`)
  }

  return res.json()
}

export const componentsQueryOptions = (offset: number, limit: number) =>
  queryOptions({
    queryKey: ['components', { offset, limit }],
    queryFn: () => fetchComponents(offset, limit),
  })
