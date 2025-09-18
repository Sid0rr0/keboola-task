import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '~/components/ui/card'
import { Link } from '@tanstack/react-router'
import { Component } from '~/types'

export function ComponentCard(component: Component) {
  return (
    <Card className="flex flex-col gap-2">
      <CardHeader className="flex flex-row items-center justify-between">
        <div className="flex flex-row items-center gap-2">
          {component?.icon?.['32'] && (
            <img src={component.icon['32']} alt={component.name} className="size-8 m-0" />
          )}
          <CardTitle className="w-max">{component.name}</CardTitle>
        </div>
        <Link to="/component/$componentId" params={{ componentId: component.id }} className="text-blue-500 hover:underline">
          View Details
        </Link>
      </CardHeader>
      <CardContent className="flex flex-col flex-1 gap-2 justify-between">
        <p>{component.shortDescription}</p>
        <ul className="flex items-center gap-2 mt-auto">
          <li className="bg-blue-200 px-4 py-1 rounded-2xl">{component.type}</li>
          {component.categories.map(category => (
            <li key={category} className="bg-muted px-4 py-1 rounded-2xl">{category}</li>
          ))}
        </ul>
      </CardContent>
    </Card>
  )
}
