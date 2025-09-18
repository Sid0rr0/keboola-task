import { useSuspenseQuery } from '@tanstack/react-query'
import { useMemo } from 'react'
import { useComponentStore } from '~/stores/components'
import { ComponentTypes } from '~/types'
import { componentsQueryOptions } from '~/utils/components'
import { ComponentCard } from '~/components/ComponentCard'

export function ComponentGrid({ page, searchTerm, type, pageSize }: { page: number, searchTerm: string, type: Array<typeof ComponentTypes[number]>, pageSize: number }) {
  const allComponents = useComponentStore(s => s.allComponents)

  const { data: pageData } = allComponents.length === 0
    ? useSuspenseQuery(componentsQueryOptions((page - 1) * pageSize, pageSize))
    : { data: allComponents }

  const componentsToUse = allComponents.length > 0
    ? allComponents
    : pageData ?? []

  const filteredComponents = useMemo(() => {
    let components = componentsToUse

    if (type.length > 0) {
      components = components.filter(component => component.type !== undefined && type.includes(component.type as (typeof ComponentTypes)[number]))
    }

    if (searchTerm && searchTerm.length >= 3) {
      const lowerSearch = searchTerm.toLowerCase()
      components = components.filter(component =>
        component.name.toLowerCase().includes(lowerSearch)
        || component.id.toLowerCase().includes(lowerSearch)
        || component.shortDescription?.toLowerCase().includes(lowerSearch),
      )
    }

    if (!searchTerm || searchTerm.length < 3) {
      components = allComponents.length > 0
        ? components.slice((page - 1) * pageSize, page * pageSize)
        : components
    }

    return components
  }, [componentsToUse, searchTerm, page, allComponents.length, type])

  return (
    <>
      {searchTerm && searchTerm?.length > 2 && (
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
