const navItems = [
	{ label: 'About', href: '#about-tag' },
	{ label: 'Experience', href: '#experience-tag' },
	{ label: 'Projects', href: '#projects-tag' },
	{ label: 'Contact', href: '#contact-tag' },
]

function NavBar() {
	return (
		<header className="fixed inset-x-0 top-0 z-50 w-full bg-lavender text-white shadow-md">
			<div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-6 md:px-10 lg:px-16">
				<a
					className="font-bold tracking-tight text-white transition-opacity hover:opacity-80"
					href="#home"
				>
					Samantha Fu
				</a>

				<nav
					aria-label="Primary navigation"
					className="flex flex-wrap items-center gap-6 text-sm font-medium text-white/90 md:gap-8"
				>
					{navItems.map((item) => (
						<a
							key={item.label}
							className="transition-opacity hover:opacity-80"
							href={item.href}
						>
							{item.label}
						</a>
					))}
				</nav>
			</div>
		</header>
	)
}

export default NavBar
