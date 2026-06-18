import { motion } from 'framer-motion'
import heroImage from '../assets/aboutIMG.jpeg'

const revealProps = {
	initial: { opacity: 0, y: 40 },
	whileInView: { opacity: 1, y: 0 },
	viewport: { once: true, margin: '-100px' },
	transition: { duration: 0.6, ease: 'easeOut' },
}

function About() {
	return (
		<section id="about" className="flex min-h-screen w-full items-center scroll-mt-28 md:px-10 lg:px-16">
			<div className="mx-auto max-w-6xl px-6 md:px-10 lg:px-16">
				<motion.p
					id="about-tag"
					className="scroll-mt-28 text-xs font-semibold tracking-wide text-lavender sm:text-sm"
					{...revealProps}
				>
					✶ Get to know me better
				</motion.p>
				<motion.h2 className="mt-2 mb-12 text-4xl font-bold text-slate-dark" {...revealProps}>
					About
				</motion.h2>

				<div className="grid grid-cols-1 items-start gap-5 md:grid-cols-2">
					<div className="flex justify-center">
						<motion.div
							className="w-[180px] overflow-hidden rounded-[24px] border border-lavender/50 bg-white/50 shadow-[0_18px_40px_-28px_rgba(124,77,255,0.45)] md:w-[340px]"
							{...revealProps}
						>
						<img
							src={heroImage}
							alt="Portrait illustration for Sam Fu"
							className="h-[220px] w-full object-cover md:h-[380px]"
						/>
						</motion.div>
					</div>

					<div className="flex flex-col gap-4">
						<div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
							<motion.div className="rounded-2xl border border-lavender/30 bg-white/65 p-6 shadow-sm" {...revealProps}>
							<p className="text-xs font-semibold tracking-[0.18em] text-lavender">
								EDUCATION
							</p>
							<p className="mt-3 text-lg font-bold text-slate-dark">
								B.S. Computer Science
							</p>
							<p className="mt-1 text-sm text-slate-dark/70">
								San Jose State State University · 2022–2026
							</p>
							</motion.div>

							<motion.div className="rounded-2xl border border-lavender/30 bg-white/60 p-6 shadow-sm" {...revealProps}>
							<p className="text-xs font-semibold tracking-[0.18em] text-lavender">
								OUTSIDE INTERESTS
							</p>
							<div className="mt-4 flex flex-wrap gap-2">
								{['Hiking', 'Baking', 'Films', 'Crafting Models' ].map(
									(interest) => (
										<span
											key={interest}
											className="rounded-full border border-lavender/30 bg-lavender/10 px-3 py-1 text-sm font-medium text-lavender-dark"
										>
											{interest}
										</span>
									),
								)}
							</div>
							</motion.div>
						</div>

						<motion.div className="rounded-2xl border border-lavender/30 bg-white/60 p-6 shadow-sm" {...revealProps}>
							<p className="text-xs font-semibold tracking-[0.18em] text-lavender">
								ABOUT ME
							</p>
							<p className="mt-4 text-sm leading-relaxed text-slate-dark/80">
								Hi, I&apos;m Sam, a Computer Science graduate interested in <b>web development</b>, <b>web development</b> and exploring <b>deep learning</b> techniques through personal projects. I am currently interested in applying for
								my masters fields in data science. I love to design and build applications that integrate 
								models I am buidling. I am looking for Fall 2026 internship and research opportunities.
							</p>
						</motion.div>
					</div>
				</div>
			</div>
		</section>
	)
}

export default About
