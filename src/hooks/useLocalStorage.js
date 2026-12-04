import { useEffect, useState } from 'react'

// State'i LocalStorage ile eşitleyen özel hook
export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(key))
      return Array.isArray(saved) ? saved : initialValue
    } catch {
      return initialValue
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch {
      // Depolama kapalıysa uygulama bellekte çalışmaya devam eder
    }
  }, [key, value])

  return [value, setValue]
}
