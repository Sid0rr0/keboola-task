import { createFileRoute } from '@tanstack/react-router'
import { componentsQueryOptions } from '@/utils/components'
import { useSuspenseQuery } from '@tanstack/react-query'

export const Route = createFileRoute('/')({
  loader: async ({ context }) => {
    await context.queryClient.ensureQueryData(
      componentsQueryOptions(0, 9),
    )
  },
  component: Home,
})

function Home() {
  const componentsQuery = useSuspenseQuery(componentsQueryOptions(0, 9))

  return (
    <div className="p-2">
      <h1 className="text-2xl font-bold">Components</h1>
      <div>
        {componentsQuery.data.map(component => (
          <div key={component.id}>{component.name}</div>
        ))}
      </div>
    </div>

  )
}
