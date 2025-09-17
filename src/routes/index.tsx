import { Suspense } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import { useSuspenseQuery } from '@tanstack/react-query'
import { componentsQueryOptions } from '@/utils/components'
import { ComponentCard } from '~/components/ComponentCard'
import { Pagination } from '~/components/Pagination'
import { ComponentsSkeleton } from '~/components/Skeleton'

type ComponentSearch = {
  page: number
}

const PAGE_SIZE = 9

export const Route = createFileRoute('/')({
  validateSearch: (search: Record<string, unknown>): ComponentSearch => ({
    page: Number(search?.page ?? 1),
  }),
  loader: async ({ context, location }) => {
    const search = location.search as unknown as ComponentSearch
    const page = search.page ?? 1
    const offset = (page - 1) * PAGE_SIZE

    await context.queryClient.ensureQueryData(
      componentsQueryOptions(offset, PAGE_SIZE),
    )
  },
  component: Home,
})

function Home() {
  const { page } = Route.useSearch()

  return (
    <div className="mx-8 lg:mx-16 py-4 flex flex-col gap-4">
      <h1 className="text-2xl font-bold">Components</h1>
      <Suspense fallback={<ComponentsSkeleton />}>
        <ComponentGrid page={page} />
      </Suspense>
      <Pagination
        currentPage={page}
        totalPages={1000}
      />
    </div>
  )
}

function ComponentGrid({ page }: { page: number }) {
  const componentsQuery = useSuspenseQuery(
    componentsQueryOptions((page - 1) * PAGE_SIZE, PAGE_SIZE),
  )

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
      {componentsQuery.data.map(component => (
        <ComponentCard key={component.id} {...component} />
      ))}
    </div>
  )
}
