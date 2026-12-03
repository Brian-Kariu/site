import React, { useState, useEffect } from 'react'

import { motion } from 'framer-motion'
import { Button } from '@/components/ui.astro/button.tsx'
import { Sun } from 'lucide-react'
import { Moon } from 'lucide-react'

const Toggle = () => {
	const [darkMode, setDarkMode] = useState(false)

	// Sync with system theme and localStorage on mount
	useEffect(() => {
		const isDark = document.documentElement.classList.contains('dark')
		setDarkMode(isDark)
	}, [])

	const toggleMode = () => {
		const newDarkMode = !darkMode
		setDarkMode(newDarkMode)

		if (newDarkMode) {
			document.documentElement.classList.add('dark')
			localStorage.setItem('theme', 'dark')
		} else {
			document.documentElement.classList.remove('dark')
			localStorage.setItem('theme', 'light')
		}
	}

	return (
		<Button
			variant='noShadow'
			size='icon'
			onClick={toggleMode}
			aria-label={darkMode ? 'Switch to light theme' : 'Switch to dark theme'}
			className='relative my-2 overflow-hidden bg-white text-black dark:bg-card dark:text-white dark:border-white [&_svg]:size-5'
		>
			<motion.div
				initial={{ y: 0, opacity: 1 }}
				animate={darkMode ? { y: -40, opacity: 0 } : { y: 0, opacity: 1 }}
				transition={{ duration: 0.5, ease: 'easeInOut' }}
				className='absolute'
			>
				<Sun aria-hidden='true' />
			</motion.div>

			<motion.div
				initial={{ y: 40, opacity: 0 }}
				animate={darkMode ? { y: 0, opacity: 1 } : { y: 40, opacity: 0 }}
				transition={{ duration: 0.5, ease: 'easeInOut' }}
				className='absolute'
			>
				<Moon aria-hidden='true' />
			</motion.div>
		</Button>
	)
}

export { Toggle }
