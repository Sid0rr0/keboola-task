import { Suspense, useEffect, useMemo, useState } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import { useQuery, useSuspenseQuery } from '@tanstack/react-query'
import { componentsQueryOptions } from '@/utils/components'
import { ComponentCard } from '~/components/ComponentCard'
import { Pagination } from '~/components/Pagination'
import { ComponentsSkeleton } from '~/components/Skeleton'
import { useComponentStore } from '@/stores/components'
import { Input } from '~/components/ui/input'
import { ComponentTypes } from '~/types'

type ComponentSearch = {
  page: number
  search?: string
  type?: typeof ComponentTypes[number]
}

const PAGE_SIZE = 9

export const Route = createFileRoute('/')({
  validateSearch: (search: Record<string, unknown>): ComponentSearch => ({
    page: Number(search?.page ?? 1),
    search: typeof search?.search === 'string' ? search.search : undefined,
    type: typeof search?.type === 'string' && ComponentTypes.includes(search.type as typeof ComponentTypes[number])
      ? (search.type as typeof ComponentTypes[number])
      : undefined,
  }),
  // loader: async ({ context, location }) => {
  //   const search = location.search as unknown as ComponentSearch
  //   const page = search.page ?? 1
  //   const offset = (page - 1) * PAGE_SIZE

  //   await context.queryClient.ensureQueryData(
  //     componentsQueryOptions(offset, PAGE_SIZE),
  //   )
  // },
  component: Home,
})

function Home() {
  const { page, search: urlSearch } = Route.useSearch()

  const componentsQuery = useQuery(
    componentsQueryOptions(0, 1000),
  )

  const allComponents = useComponentStore(state => state.allComponents)
  const shouldFetchPage = allComponents.length === 0

  useEffect(() => {
    if (componentsQuery.data) {
      useComponentStore.setState({ allComponents: componentsQuery.data })
    }
  }, [componentsQuery.data])

  const totalPages = useMemo(() => {
    return Math.ceil((allComponents?.length || 0) / PAGE_SIZE)
  }, [allComponents])

  const navigate = Route.useNavigate()
  const [searchTerm, setSearchTerm] = useState(urlSearch ?? '')
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    setSearchTerm(value)

    navigate({
      search: old => ({
        ...old,
        search: value,
        page: 1,
      }),
    })
  }

  return (
    <div className="mx-8 lg:mx-16 py-4 flex flex-col gap-4">
      <div className="flex gap-2 justify-between">
        <h1 className="text-2xl font-bold">Components</h1>
        <div className="flex flex-col items-center gap-2">
          <Input
            type="text"
            placeholder="Search components..."
            value={searchTerm}
            onChange={handleSearchChange}
            className="border border-gray-300 rounded px-2 py-1"
            disabled={componentsQuery.isLoading}
          />
        </div>
      </div>
      {shouldFetchPage
        ? (
            <Suspense fallback={<ComponentsSkeleton />}>
              <ComponentGrid page={page} searchTerm={searchTerm} />
            </Suspense>
          )
        : (
            <ComponentGrid page={page} searchTerm={searchTerm} />
          )}
      <Pagination
        currentPage={page}
        totalPages={totalPages || 100}
      />
    </div>
  )
}

function ComponentGrid({ page, searchTerm }: { page: number, searchTerm: string }) {
  const allComponents = useComponentStore(s => s.allComponents)

  const { data: pageData } = allComponents.length === 0
    ? useSuspenseQuery(componentsQueryOptions((page - 1) * PAGE_SIZE, PAGE_SIZE))
    : { data: allComponents }

  const componentsToUse = allComponents.length > 0
    ? allComponents
    : pageData ?? []

  const filteredComponents = useMemo(() => {
    if (!searchTerm || searchTerm.length < 3) {
      return allComponents.length > 0
        ? componentsToUse.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)
        : componentsToUse
    }

    // global search
    return componentsToUse.filter(component =>
      component.name.toLowerCase().includes(searchTerm.toLowerCase())
      || component.id.toLowerCase().includes(searchTerm.toLowerCase())
      || component.shortDescription?.toLowerCase().includes(searchTerm.toLowerCase()),
    )
  }, [componentsToUse, searchTerm, page, allComponents.length])

  return (
    <>
      {searchTerm && searchTerm.length > 2 && (
        <span className="text-sm text-muted-foreground">
          {filteredComponents.length}
          {' '}
          result(s)
        </span>
      )}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
        {filteredComponents.map(component => (
          <ComponentCard key={component.id} {...component} />
        ))}
      </div>
    </>
  )
}
