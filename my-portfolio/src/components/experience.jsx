import { motion } from 'framer-motion'

const revealProps = {
	initial: { opacity: 0, y: 40 },
	whileInView: { opacity: 1, y: 0 },
	viewport: { once: true, margin: '-100px' },
	transition: { duration: 0.6, ease: 'easeOut' },
}

const achievementItems = [
	'Recognized as Dean\'s List Scholar of Fall 2025',
	'Participated in Cal Hacks 12.0 for web development and integrating ai agents',
	'Won first place in Zepp Health at Cal Hacks 10.0 for implementing a software solution in wearable technnology',
]

const academicItems = [
	'B.S. in Computer Science at State University, 2022–2026.',
	'Relevant coursework in data structures, algorithms, databases, computer vision, machine learning, server-side programming, calculus, and linear algebra.',
	'GPA: 3.45 / 4.0',
	'Languages: Fluent English, Intermediate Japanese'
]

const experienceItems = [
	'Python Tutor: Provided one-on-one tutoring sessions to students learning Python programming, algorithms, and mathematics',
	'ICPC Contestant: Participated in the International Collegiate Programming Contest, solving complex algorithmic problems under time constraints.'
]

const skillGroups = [
	{
		label: 'Languages',
		items: ['Python', 'Java', 'TypeScript', 'JavaScript', 'SQL', 'C', 'CSS'],
	},
	{
		label: 'Frameworks',
		items: ['React', 'Next.js', 'Tailwind CSS', 'Node.js', 'Pygame'],
	},
	{
		label: 'Infra',
		items: ['Supabase', 'MongoDB', 'AWS', 'GitHub Actions', 'SQLAlchemy'],
	},
]

function Experience() {
	return (
		<motion.section id="experience" className="w-full" {...revealProps}>
			<div className="mx-auto max-w-6xl px-6 md:px-10 lg:px-16">
				<motion.p
					id="experience-tag"
					className="scroll-mt-28 text-xs font-semibold uppercase tracking-wider text-lavender"
					{...revealProps}
				>
					✶ What I&apos;ve Done
				</motion.p>
				<motion.h2 className="mt-2 mb-12 text-4xl font-bold text-slate-dark" {...revealProps}>
					Experience
				</motion.h2>

				<div className="grid grid-cols-1 gap-8 md:grid-cols-2">
					<motion.div className="rounded-2xl border border-lavender/30 bg-white/70 p-8 shadow-sm" {...revealProps}>
						<p className="text-sm font-semibold tracking-[0.18em] text-lavender">
							ACHIEVEMENTS
						</p>
						<h3 className="mt-3 text-xl font-bold text-slate-dark">
							Awards &amp; Recognition
						</h3>
						<ul className="mt-5 space-y-3 text-sm text-slate-dark/80">
							{achievementItems.map((item) => (
								<li key={item} className="flex gap-3">
									<span className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-lavender" />
									<span>{item}</span>
								</li>
							))}
						</ul>
					</motion.div>

					<motion.div className="rounded-2xl border border-lavender/30 bg-white/70 p-8 shadow-sm" {...revealProps}>
						<p className="text-sm font-semibold tracking-[0.18em] text-lavender">
							EDUCATION
						</p>
						<h3 className="mt-3 text-xl font-bold text-slate-dark">
							Academic Background
						</h3>
						<ul className="mt-5 space-y-3 text-sm text-slate-dark/80">
							{academicItems.map((item) => (
								<li key={item} className="flex gap-3">
									<span className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-lavender" />
									<span>{item}</span>
								</li>
							))}
						</ul>
					</motion.div>

					

					<motion.div className="rounded-2xl border border-lavender/30 bg-white/70 p-8 shadow-sm md:col-span-2" {...revealProps}>
						<p className="text-sm font-semibold tracking-[0.18em] text-lavender">
							SKILLS
						</p>
						<h3 className="mt-3 text-xl font-bold text-slate-dark">
							Tech Stack
						</h3>

						<div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-6">
							{skillGroups.map((group) => (
								<div key={group.label}>
									<p className="text-xs font-bold uppercase tracking-wider text-slate-dark/70">
										{group.label}
									</p>
									<div className="mb-4 mt-2 flex flex-wrap gap-2">
										{group.items.map((item) => (
											<span
												key={item}
												className="rounded-full border border-lavender/20 bg-lavender/10 px-3 py-1 text-sm font-medium text-lavender-dark"
											>
												{item}
											</span>
										))}
									</div>
								</div>
							))}
						</div>
					</motion.div>
				</div>
			</div>
		</motion.section>
	)
}

export default Experience
