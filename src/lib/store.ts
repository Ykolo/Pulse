import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import type { Lang } from './i18n'

export type Tab = 'trending' | 'bookmarks' | 'discover'
export type Range = 'today' | 'week' | 'month'
export type Filter = 'all' | 'rising' | 'new' | 'starred'

interface PulseStore {
  lang: Lang
  tab: Tab
  range: Range
  filter: Filter
  bookmarks: Set<string>
  loginOpen: boolean
  cmdkOpen: boolean
  selectedProjectId: string | null
  setLang: (lang: Lang) => void
  setTab: (tab: Tab) => void
  setRange: (range: Range) => void
  setFilter: (filter: Filter) => void
  toggleBookmark: (id: string) => void
  setLoginOpen: (open: boolean) => void
  setCmdkOpen: (open: boolean) => void
  setSelectedProject: (id: string | null) => void
}

interface PersistedState {
  lang?: Lang
  bookmarks?: string[]
}

export const usePulseStore = create<PulseStore>()(
  persist(
    (set) => ({
      lang: 'FR',
      tab: 'trending',
      range: 'week',
      filter: 'all',
      bookmarks: new Set<string>(),
      loginOpen: false,
      cmdkOpen: false,
      selectedProjectId: null,
      setLang: (lang) => set({ lang }),
      setTab: (tab) => set({ tab }),
      setRange: (range) => set({ range }),
      setFilter: (filter) => set({ filter }),
      toggleBookmark: (id) =>
        set((state) => {
          const next = new Set(state.bookmarks)
          if (next.has(id)) next.delete(id)
          else next.add(id)
          return { bookmarks: next }
        }),
      setLoginOpen: (loginOpen) => set({ loginOpen }),
      setCmdkOpen: (cmdkOpen) => set({ cmdkOpen }),
      setSelectedProject: (selectedProjectId) => set({ selectedProjectId }),
    }),
    {
      name: 'pulse-store',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        lang: state.lang,
        bookmarks: [...state.bookmarks],
      }),
      merge: (persisted, current) => {
        const p = persisted as PersistedState | null
        return {
          ...current,
          lang: p?.lang ?? current.lang,
          bookmarks: new Set(p?.bookmarks ?? []),
        }
      },
    }
  )
)
