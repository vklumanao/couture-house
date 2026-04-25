import { useTheme } from "../context/ThemeContext"

function ThemeToggle({ className = "" }) {
  const { theme, toggleTheme } = useTheme()
  const isNoir = theme === "noir"

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className={`inline-flex items-center gap-2 border border-white/40 px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-white transition hover:border-champagne hover:text-champagne ${className}`}
      aria-label={`Switch to ${isNoir ? "light" : "noir"} theme`}
    >
      <span>{isNoir ? "Light" : "Noir"}</span>
      <span className="h-1.5 w-1.5 rounded-full bg-champagne" />
    </button>
  )
}

export default ThemeToggle
