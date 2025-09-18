import { createFileRoute } from '@tanstack/react-router'
import { componentQueryOptions } from '~/utils/components'
import ReactMarkdown from 'react-markdown'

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
      <ul className="flex gap-2 mt-auto">
        {data.categories.map(category => (
          <li key={category} className="bg-muted px-4 py-1 rounded-2xl">{category}</li>
        ))}
      </ul>
      <p>{data.shortDescription}</p>

      <h2 className="text-xl font-semibold">Long Description:</h2>
      <ReactMarkdown>
        {data.longDescription}
      </ReactMarkdown>
    </main>
  )
}
