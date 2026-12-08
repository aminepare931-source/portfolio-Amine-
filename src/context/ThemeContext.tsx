import React, { createContext, useContext, useEffect, useState } from 'react'

export type Theme = 'dark' | 'light'
const Ctx = createContext<{ theme: Theme; toggleTheme: () => void }>({ theme: 'dark', toggleTheme: () => {} })

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setTheme] = useState<Theme>(() => (document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark'))
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    try { localStorage.setItem('amine_theme', theme) } catch { /* ignore */ }
    document.querySelector('meta[name=theme-color]')?.setAttribute('content', theme === 'light' ? '#f5f7fd' : '#050b1f')
  }, [theme])
  return <Ctx.Provider value={{ theme, toggleTheme: () => setTheme((x) => (x === 'dark' ? 'light' : 'dark')) }}>{children}</Ctx.Provider>
}
export const useTheme = () => useContext(Ctx)
