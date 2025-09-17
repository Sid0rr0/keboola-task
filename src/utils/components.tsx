import { queryOptions } from '@tanstack/react-query'
import { Component } from '~/types'

export async function fetchComponents(offset: number, limit: number): Promise<Component[]> {
  const res = await fetch(`${import.meta.env.VITE_API_URL}/apps?offset=${offset}&limit=${limit}`)

  if (!res.ok) {
    throw new Error(`Failed to fetch components: ${res.status}`)
  }

  return res.json()
}

export const componentsQueryOptions = (offset: number, limit: number) =>
  queryOptions({
    queryKey: ['components', { offset, limit }],
    queryFn: () => fetchComponents(offset, limit),
    placeholderData: previousData => previousData,
    // placeholderData: (oldData, query) => {
    //   // oldData is undefined on first load
    //   const previousQueryKey = ['components', { offset: offset - limit, limit }]
    //   return query.queryClient.getQueryData(previousQueryKey) ?? []
    // },
  })
