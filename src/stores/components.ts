import { create } from 'zustand'
import { Component } from '~/types'

type ComponentStore = {
  allComponents: Component[]
  setAllComponents: (items: Component[]) => void
}

export const useComponentStore = create<ComponentStore>(set => ({
  allComponents: [],
  setAllComponents: items => set({ allComponents: items }),
}))
