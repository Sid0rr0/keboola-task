import { createFileRoute } from '@tanstack/react-router'
import ReactMarkdown from 'react-markdown'
import { componentQueryOptions } from '~/utils/components'

export const Route = createFileRoute('/component/$componentId')({
  loader: async ({ context, params }) => {
    return await context.queryClient.ensureQueryData(
      componentQueryOptions(params.componentId),
    )
  },
  component: RouteComponent,
})

function RouteComponent() {
  const data = Route.useLoaderData()
  return (
    <main className="mx-8 lg:mx-16 py-4 flex flex-col gap-4">
      <div className="flex flex-row items-center gap-2">
        {data?.icon?.['32'] && (
          <img src={data.icon['32']} alt={data.name} className="size-8 m-0" />
        )}
        <h1 className="text-2xl font-bold w-max">{data.name}</h1>
        <span>
          (version:
          {' '}
          {data.version}
          )
        </span>
      </div>
      <div>
        Type:
        {' '}
        <span className="bg-blue-200 px-4 py-1 rounded-2xl">
          {data.type}
        </span>
      </div>
      <div>
        Categories:
        {' '}
        {data.categories.length > 0
          ? data.categories.map(category => (
              <span key={category} className="bg-muted px-4 py-1 rounded-2xl mr-2">{category}</span>
            ))
          : <span>No categories</span>}
      </div>
      <p>{data.shortDescription}</p>

      <h2 className="text-xl font-semibold">Long Description:</h2>
      <ReactMarkdown>
        {data.longDescription}
      </ReactMarkdown>
    </main>
  )
}
