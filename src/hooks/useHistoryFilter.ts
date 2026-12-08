import { useMemo, useState } from 'react'
import { passwordFilters, passwordHistory } from '../utils/types'

export const clearFilterConfig: passwordFilters = {
  text: '',
  length: null,
  strengths: [],
  favorite: false,
  from: null,
  to: null,
}

export const useHistoryFilter = (history: passwordHistory) => {
  const [filterConfig, setFilterConfig] = useState<passwordFilters>(clearFilterConfig)

  const filteredHistory = useMemo(() => {
    return history.filter( (item) => {
      // if (item.password.length === filterConfig.length) return true
      // if (item.strength === filterConfig.strength) return true
    //
    })
  }, [history, filterConfig])

  return { filteredHistory, filterConfig, setFilterConfig, clearFilterConfig };
}
