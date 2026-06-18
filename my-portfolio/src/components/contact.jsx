import { motion } from 'framer-motion'
import cloverImg from '../assets/CloverIMG.png'

const socialLinks = [
	{
		label: 'GITHUB',
		value: 'github.com/samfvv',
		href: 'https://github.com/samfvv',
		icon: (
			<svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
				<path d="M12 2C6.48 2 2 6.58 2 12.26c0 4.54 2.87 8.39 6.84 9.75.5.09.68-.22.68-.48 0-.24-.01-1.03-.02-1.87-2.78.62-3.37-1.22-3.37-1.22-.45-1.18-1.1-1.49-1.1-1.49-.9-.63.07-.62.07-.62 1 .07 1.53 1.04 1.53 1.04.88 1.54 2.31 1.1 2.87.84.09-.65.35-1.1.64-1.35-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.31.1-2.73 0 0 .84-.27 2.75 1.05.8-.23 1.66-.35 2.52-.35s1.72.12 2.52.35c1.91-1.32 2.75-1.05 2.75-1.05.55 1.42.2 2.47.1 2.73.64.72 1.03 1.63 1.03 2.75 0 3.94-2.35 4.81-4.58 5.06.36.31.68.92.68 1.86 0 1.34-.01 2.42-.01 2.75 0 .26.18.58.69.48A10.28 10.28 0 0 0 22 12.26C22 6.58 17.52 2 12 2z" />
			</svg>
		),
	},
	{
		label: 'LINKEDIN',
		value: 'linkedin.com/in/samanthafu',
		href: 'https://www.linkedin.com/in/samantha-fu-',
		icon: (
			<svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
				<path d="M4.98 3.5A2.48 2.48 0 1 1 4.98 8a2.48 2.48 0 0 1 0-4.5ZM3 9h4v12H3V9Zm7 0h3.8v1.64h.05c.53-1 1.84-2.05 3.79-2.05 4.05 0 4.8 2.66 4.8 6.12V21h-4v-5.64c0-1.34-.03-3.07-1.87-3.07-1.88 0-2.17 1.47-2.17 2.98V21h-4V9Z" />
			</svg>
		),
	},
	{
		label: 'EMAIL',
		value: 'sam.fu318@gmail.com',
		href: 'mailto:sam.fu318@gmail.com',
		icon: (
			<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5" aria-hidden="true">
				<path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1Z" />
				<path strokeLinecap="round" strokeLinejoin="round" d="m4 7 8 6 8-6" />
			</svg>
		),
	},
]

function Contact() {
	return (
		<motion.section
			id="contact"
			className="w-full py-20 scroll-mt-28"
			initial={{ opacity: 0, y: 40 }}
			whileInView={{ opacity: 1, y: 0 }}
			viewport={{ once: true, amount: 0.2 }}
			transition={{ duration: 0.6, ease: 'easeOut' }}
		>
			<div className="mx-auto max-w-6xl px-6 md:px-10 lg:px-16">
				<p
					id="contact-tag"
					className="scroll-mt-28 text-xs font-semibold uppercase tracking-wider text-lavender"
				>
					✶ Get In Touch
				</p>
				<h2 className="mt-2 mb-12 text-4xl font-bold text-slate-dark">
					Contact
				</h2>

				<div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.05fr_0.95fr]">
					<div>
						<p className="max-w-lg text-sm leading-relaxed text-slate-dark/80 my-6">
							I&apos;m open to internship opportunities and collaborating on projects. Please
							reach out to me!
						</p>

						<div className="flex justify-center mt-8">
							<img src={cloverImg} alt="Framer Graphic" className="w-36 h-36 object-contain" />
						</div>

					</div>

					<div className="space-y-4">
						{socialLinks.map((item) => (
							<motion.a
								key={item.label}
								href={item.href}
								target={item.href.startsWith('#') ? undefined : '_blank'}
								rel={item.href.startsWith('#') ? undefined : 'noreferrer'}
								className="flex items-center justify-between rounded-2xl border border-lavender/30 bg-white/70 p-5 shadow-sm"
								whileHover={{ scale: 1.03, y: -2 }}
								transition={{ duration: 0.2 }}
							>
								<div className="flex items-center gap-4">
									<span className="flex h-11 w-11 items-center justify-center rounded-xl bg-lavender/10 text-lavender">
										{item.icon}
									</span>
									<div>
										<p className="text-xs font-semibold uppercase tracking-[0.18em] text-lavender">
											{item.label}
										</p>
										<p className="mt-1 text-sm font-medium text-slate-dark/80">
											{item.value}
										</p>
									</div>
								</div>
								<span className="text-lg font-semibold text-lavender">
									&rarr;
								</span>
							</motion.a>
						))}
					</div>
				</div>

				<p className="mt-20 mb-8 text-center text-xs text-slate-dark/60">
					Built by Samantha Fu · 2026
				</p>
			</div>
		</motion.section>
	)
}

export default Contact
