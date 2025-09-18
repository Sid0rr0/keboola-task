import type { components } from './schema.tsx'

// export type AppsResponsePartial = paths['/apps?offset={offset}&limit={limit}']['get']['responses']['200']['content']['application/json']

// export type AppsResponse = (Omit<AppsResponsePartial[number], 'name'> & { name: string })[]

// export type Component = components['schemas']['App']
// export type Component = AppsResponsePartial['items'][number] & { id: string } & { icon: Record<string, string> , null } & { categories: string[] }
export type Component = components['schemas']['App'] & { id: string } & { icon: Record<string, string> | null } & { categories: string[] } & { version: string } & { type: typeof ComponentTypes[number] | undefined }

// export type ComponentType = 'extractor' | 'application' | 'writer' | 'processor' | 'code-pattern' | 'other'
export const ComponentTypes = ['extractor', 'application', 'writer', 'processor', 'code-pattern', 'other'] as const
export type ComponentType = typeof ComponentTypes[number]
