import { createContext, useContext, useEffect, useMemo, useState } from "react"

const THEME_KEY = "tm-theme"
const ThemeContext = createContext(null)

function getInitialTheme() {
  const storedTheme = localStorage.getItem(THEME_KEY)
  if (storedTheme === "light" || storedTheme === "noir") {
    return storedTheme
  }

  const prefersDark = window.matchMedia?.("(prefers-color-scheme: dark)").matches
  return prefersDark ? "noir" : "light"
}

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(getInitialTheme)

  useEffect(() => {
    const root = document.documentElement
    root.classList.toggle("theme-noir", theme === "noir")
    localStorage.setItem(THEME_KEY, theme)
  }, [theme])

  const value = useMemo(
    () => ({
      theme,
      isNoir: theme === "noir",
      setTheme,
      toggleTheme: () => setTheme((prev) => (prev === "light" ? "noir" : "light")),
    }),
    [theme],
  )

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

export function useTheme() {
  const context = useContext(ThemeContext)
  if (!context) {
    throw new Error("useTheme must be used within ThemeProvider")
  }
  return context
}
