import { useEffect } from 'react'
import assets from '../assets/assets'

const ThemeToggleBtn = ({ theme, setTheme }) => {


  useEffect(() => {
    const root = document.documentElement

    if (theme === 'dark') {
      root.classList.add('dark')
    } else {
      root.classList.remove('dark')
    }

    localStorage.setItem('theme', theme)
  }, [theme])

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark')
  }

  return (
    <button
      onClick={toggleTheme}
      aria-label="Toggle Theme"
      className="w-9 h-9 flex items-center justify-center
                 border border-gray-500 rounded-full
                 hover:scale-105 transition"
    >
      <img
        src={theme === 'dark' ? assets.sun_icon : assets.moon_icon}
        alt="Theme Icon"
        className="w-5 h-5"
      />
    </button>
  )
}

export default ThemeToggleBtn
