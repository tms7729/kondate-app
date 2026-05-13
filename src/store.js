import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { SAMPLE_RECIPES, INITIAL_MASTERS, WEEKDAY_KEYS, uuid } from './constants.js'

function getMonday(offset = 0) {
  const d = new Date()
  const day = d.getDay()
  const diff = day === 0 ? -6 : 1 - day
  d.setDate(d.getDate() + diff + offset * 7)
  d.setHours(0, 0, 0, 0)
  return d
}

export function weekLabel(monday) {
  const y = monday.getFullYear()
  const m = monday.getMonth() + 1
  const d = monday.getDate()
  const weekNum = Math.ceil(d / 7)
  return `${y}-${String(m).padStart(2,'0')}-W${weekNum}`
}

export function weekDisplayLabel(monday) {
  const m = monday.getMonth() + 1
  const d = monday.getDate()
  const end = new Date(monday); end.setDate(end.getDate() + 6)
  const em = end.getMonth() + 1
  const ed = end.getDate()
  return `${m}/${d} — ${em}/${ed}`
}

export const useStore = create(
  persist(
    (set, get) => ({
      recipes: SAMPLE_RECIPES,
      weekMenus: [],
      masters: INITIAL_MASTERS,
      weekOffset: 0,

      // Week helpers
      currentMonday: () => getMonday(get().weekOffset),

      getOrCreateWeekMenu: (monday) => {
        const label = weekLabel(monday)
        const existing = get().weekMenus.find(w => w.weekLabel === label)
        if (existing) return existing
        const wm = {
          id: uuid(),
          weekLabel: label,
          startDate: monday.toISOString(),
          entries: WEEKDAY_KEYS.map(k => ({ weekday: k, recipeId: null, note: null })),
          shoppingChecks: [],
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        }
        set(s => ({ weekMenus: [...s.weekMenus, wm] }))
        return wm
      },

      setWeekOffset: (offset) => set({ weekOffset: offset }),

      setDayEntry: (weekLabel, dayIndex, recipeId, note) => {
        set(s => ({
          weekMenus: s.weekMenus.map(wm => {
            if (wm.weekLabel !== weekLabel) return wm
            const entries = wm.entries.map((e, i) =>
              i === dayIndex ? { ...e, recipeId, note } : e
            )
            return { ...wm, entries, updatedAt: new Date().toISOString() }
          })
        }))
      },

      copyWeek: (sourceLabel, targetLabel) => {
        const sourceWm = get().weekMenus.find(w => w.weekLabel === sourceLabel)
        if (!sourceWm) return
        set(s => ({
          weekMenus: s.weekMenus.map(wm => {
            if (wm.weekLabel !== targetLabel) return wm
            return {
              ...wm,
              entries: sourceWm.entries.map(e => ({ ...e })),
              shoppingChecks: [],
              updatedAt: new Date().toISOString(),
            }
          })
        }))
      },

      addRecipe: (recipe) => set(s => ({ recipes: [...s.recipes, recipe] })),

      updateRecipe: (id, updates) => set(s => ({
        recipes: s.recipes.map(r => r.id === id ? { ...r, ...updates, updatedAt: new Date().toISOString() } : r)
      })),

      deleteRecipe: (id) => set(s => ({
        recipes: s.recipes.map(r => r.id === id ? { ...r, isDeleted: true, updatedAt: new Date().toISOString() } : r)
      })),

      toggleCheck: (weekLabel, key) => {
        set(s => ({
          weekMenus: s.weekMenus.map(wm => {
            if (wm.weekLabel !== weekLabel) return wm
            const existing = wm.shoppingChecks.find(c => c.key === key)
            const shoppingChecks = existing
              ? wm.shoppingChecks.map(c => c.key === key ? { ...c, checked: !c.checked } : c)
              : [...wm.shoppingChecks, { key, checked: true }]
            return { ...wm, shoppingChecks, updatedAt: new Date().toISOString() }
          })
        }))
      },

      setMasterStaple: (name, isStaple) => {
        set(s => {
          const existing = s.masters.find(m => m.canonicalName === name)
          if (existing) {
            return { masters: s.masters.map(m => m.canonicalName === name ? { ...m, isStaple } : m) }
          }
          return { masters: [...s.masters, { id: uuid(), canonicalName: name, defaultUnit: '適量', category: 'seasoning', isStaple }] }
        })
      },
    }),
    { name: 'kondate-storage' }
  )
)
