import { Suspense, useEffect, useMemo, useState } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import { useQuery } from '@tanstack/react-query'
import { componentsQueryOptions } from '@/utils/components'

import { Pagination } from '~/components/Pagination'
import { ComponentsSkeleton } from '~/components/Skeleton'
import { useComponentStore } from '@/stores/components'
import { Input } from '~/components/ui/input'
import { ComponentTypes } from '~/types'
import { MultiSelect } from '@/components/multi-select'
import { ComponentGrid } from '~/components/ComponentGrid'

type ComponentSearch = {
  page: number
  search?: string
  type?: string
}

const PAGE_SIZE = 9

export const Route = createFileRoute('/')({
  validateSearch: (search: Record<string, unknown>): ComponentSearch => {
    let types: string | undefined = undefined

    if (typeof search?.type === 'string') {
      const typeArray = search.type.split(',').filter(t =>
        ComponentTypes.includes(t as typeof ComponentTypes[number]),
      )
      if (typeArray.length > 0) {
        types = typeArray.join(',')
      }
    }

    return {
      page: Number(search?.page ?? 1),
      search: typeof search?.search === 'string' ? search.search : undefined,
      type: types,
    }
  },
  component: Home,
})

function Home() {
  const { page, search: urlSearch, type: urlType } = Route.useSearch()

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
  const [selectedValues, setSelectedValues] = useState<Array<typeof ComponentTypes[number]>>(
    urlType ? (urlType as string).split(',').filter(t => ComponentTypes.includes(t as typeof ComponentTypes[number])) as Array<typeof ComponentTypes[number]> : [],
  )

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

  const handleTypeChange = (values: string[]) => {
    const filtered = values.filter((t): t is typeof ComponentTypes[number] => ComponentTypes.includes(t as typeof ComponentTypes[number]))
    setSelectedValues(filtered)
    navigate({
      search: old => ({
        ...old,
        type: filtered.length > 0 ? filtered.join(',') : undefined,
        page: 1,
      }),
    })
  }

  const options = ComponentTypes.map(type => ({ label: type, value: type }))

  return (
    <div className="mx-8 lg:mx-16 py-4 flex flex-col gap-4">
      <div className="flex flex-col md:flex-row gap-2 justify-between">
        <h1 className="text-2xl font-bold">Components</h1>
        <div className="flex items-center gap-2">
          <MultiSelect
            options={options}
            onValueChange={handleTypeChange}
            defaultValue={selectedValues}
            placeholder="Filter by type"
          />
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
              <ComponentGrid page={page} searchTerm={searchTerm} type={selectedValues} pageSize={PAGE_SIZE} />
            </Suspense>
          )
        : (
            <ComponentGrid page={page} searchTerm={searchTerm} type={selectedValues} pageSize={PAGE_SIZE} />
          )}

      <Pagination
        currentPage={page}
        totalPages={totalPages || 100}
      />
    </div>
  )
}
