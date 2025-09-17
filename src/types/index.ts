import type { components, paths } from './schema.tsx'

export type Component = components['schemas']['App']

export type AppsResponse = paths['/apps?offset={offset}&limit={limit}']['get']['responses']['200']['content']['application/json']
