import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { detectRegion, defaultVatMode, REGIONS } from '../lib/geo'

/**
 * Holds the visitor's commercial region and the HT / TTC display mode.
 *
 * Trello [Site] 6HMOCBjN — France = TTC, Europe = HT, hors Europe = HT.
 * The detected value is only a default: the user can flip the toggle on the
 * pricing block and the choice is remembered.
 */
const RegionContext = createContext(null)

const STORAGE_KEY = 'mip-vat-mode'
const MODES = ['ht', 'ttc']

export function RegionProvider({ children }) {
  const [region] = useState(detectRegion)
  const [vatMode, setVatModeState] = useState(() => {
    if (typeof window === 'undefined') return 'ttc'
    const stored = localStorage.getItem(STORAGE_KEY)
    return MODES.includes(stored) ? stored : defaultVatMode(detectRegion())
  })

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, vatMode)
  }, [vatMode])

  const setVatMode = useCallback((next) => {
    if (MODES.includes(next)) setVatModeState(next)
  }, [])

  const value = useMemo(
    () => ({
      region,
      isFrance: region === REGIONS.FR,
      vatMode,
      setVatMode,
      /** Suffix key to append to the price, e.g. `pricing.ht` / `pricing.ttc`. */
      vatKey: vatMode === 'ht' ? 'pricing.ht' : 'pricing.ttc',
    }),
    [region, vatMode, setVatMode],
  )

  return <RegionContext.Provider value={value}>{children}</RegionContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useRegion() {
  const ctx = useContext(RegionContext)
  if (!ctx) throw new Error('useRegion must be used within RegionProvider')
  return ctx
}
