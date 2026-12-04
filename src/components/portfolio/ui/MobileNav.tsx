import React from 'react'
import { ExternalLink } from 'lucide-react'
import { Button } from '@/components/ui.astro/button.tsx'
import { Menu } from 'lucide-react'
import { X } from 'lucide-react'
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuGroup,
	DropdownMenuItem,
	DropdownMenuTrigger
} from '@/components/ui.astro/dropdown-menu.tsx'

interface MenuItem {
	title: string
	path: string
}

interface MobileNavProps {
	menuitems: MenuItem[]
}

const MobileNav: React.FC<MobileNavProps> = ({ menuitems }) => {
	const [isOpen, setIsOpen] = React.useState(false)
	// Section to scroll to once the menu has closed. Radix moves focus back to the
	// trigger on close, which would cancel a smooth scroll started any earlier.
	// The menu is non-modal so Radix does not lock page scrolling while closing.
	const pendingTarget = React.useRef<string | null>(null)

	const handleCloseAutoFocus = (event: Event) => {
		const path = pendingTarget.current
		pendingTarget.current = null
		const element = path ? document.getElementById(path) : null
		if (!element) return

		event.preventDefault()
		element.setAttribute('tabindex', '-1')
		element.focus({ preventScroll: true })
		history.replaceState(null, '', `#${path}`)
		// Wait a frame so the menu has fully unmounted before scrolling.
		requestAnimationFrame(() => element.scrollIntoView({ behavior: 'smooth', block: 'start' }))
	}

	return (
		<div className='md:hidden align-middle'>
			<DropdownMenu modal={false} onOpenChange={setIsOpen}>
				<DropdownMenuTrigger asChild>
					<Button
						size='icon'
						variant='neutral'
						aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
						className='my-2 bg-white text-black dark:bg-card dark:text-white dark:border-white'
					>
						{isOpen ? <X aria-hidden='true' /> : <Menu aria-hidden='true' />}
					</Button>
				</DropdownMenuTrigger>
				<DropdownMenuContent
					className='min-w-40 bg-white dark:bg-primary py-3'
					align='end'
					onCloseAutoFocus={handleCloseAutoFocus}
				>
					<DropdownMenuGroup>
						{menuitems.map((item, index) => (
							<DropdownMenuItem
								className='bg-white dark:bg-card dark:text-white'
								key={index}
								onSelect={() => {
									pendingTarget.current = item.path
								}}
							>
								{item.title}
							</DropdownMenuItem>
						))}
						<DropdownMenuItem
							className='bg-white dark:bg-card dark:text-white'
							onClick={() => {
								setIsOpen(false)
								window.location.href = '/blog/'
							}}
						>
							<span className='flex items-center gap-2'>
								Blog <ExternalLink size={16} aria-hidden='true' />
							</span>
						</DropdownMenuItem>
					</DropdownMenuGroup>
				</DropdownMenuContent>
			</DropdownMenu>
		</div>
	)
}

export { MobileNav }
