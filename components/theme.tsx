"use client"

import { Moon, Sun } from 'lucide-react'
import { useTheme } from 'next-themes'

export const ThemeChanger = () => {
  const { resolvedTheme, setTheme } = useTheme()

  const handleThemeChange = () => {
    if (resolvedTheme === 'light') {
      setTheme('dark')
    } else {
      setTheme('light')
    }
  }

  return (
    <div className='h-8 w-8 flex justify-center items-center'>
      <button onClick={handleThemeChange}>
        {resolvedTheme === 'dark' ? <Moon className='h-5'/> : <Sun className=' h-5'/>}
      </button>
    </div>
  )
}