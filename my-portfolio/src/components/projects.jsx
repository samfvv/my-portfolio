import { motion } from 'framer-motion'
import catordleImg from '../assets/catordleIMG.png'
import ecoImg from '../assets/ecoIMG.png'
import zeppImg from '../assets/zeppIMG.png'
import dawnedImg from '../assets/dawnedIMG.png'
import crossingIMG from '../assets/output4_crossings.png'

const revealProps = {
	initial: { opacity: 0, y: 40 },
	whileInView: { opacity: 1, y: 0 },
	viewport: { once: true, margin: '-100px' },
	transition: { duration: 0.6, ease: 'easeOut' },
}

const projects = [
	{
		title: 'Fracture Detection',
		description:
			'This project used computer vision techniques and OpenAI source code to detect fractures of a geological photograph. Different techniques were implemented to improve the accuracy of the detection including greyscaling and edge detection. OpenCV techniques such as Houghs Transform were utilized to identify straight lines of the image that intersect with each other such like an X-shaped pattern.',
		tech: ['C', 'C++', 'OpenCV'],
		image: crossingIMG,
		ref: 'https://github.com/satam2/cv-term-project.git'
	},
	{
		title: 'Dawned',
		description:
			'For a hackathon project with a team, developed a full-stack, AI-powered study application using React Native, JavaScript, and Tailwind CSS. Integrated advanced AI agents to deliver personalized chatbot assistance for complex topics and automatically generate flashcards and study questions from user-provided content. Designed, deployed, and hosted a Supabase database server to securely track user learning progress, analytics, and historical performance statistics.',
		tech: ['React', 'JavaScript', 'Tailwind CSS', 'Supabase', 'Letta AI'],
		image: dawnedImg,
		ref: 'https://github.com/ktagdiwala/calhacks12.git'
	},
	{
		title: 'Eco-Leveling',
		description:
			' A team project that developed a full-stack, university-based social media application utilizing React Native, TypeScript, and ElysiaJS. Architected a scalable MongoDB schema to handle user authentication, media uploads, and social data. Implemented high-performance database queries and ranking logic to calculate and display real-time school engagement metrics, enhancing user interaction across campus.',
		tech: ['React', 'JavaScript', 'Letta AI'	],
		imageClass: 'bg-[radial-gradient(circle_at_top_left,#6d4fd6_0%,#2a193f_45%,#120b1d_100%)]',
		tech: ['React', 'Tailwind CSS', 'TypeScript', 'MongoDB', ' ElysiaJS'],
		image: ecoImg,
		ref: 'https://github.com/sk4rm/sjsu-cs160-project.git'
	},
	{
		title: 'Catordle',
		description:
			'Engineered a Wordle-inspired gaming application featuring a custom, cat-themed user interface built in Python. Implemented a robust SQLite database to manage user accounts, game history, and achievement tracking. Designed and integrated a dynamic scoring system that calculates user progress and updates the interface in real-time based on in-game performance.',
		tech: ['Python', 'Pygames', 'SQLAlchemy', 'Matplotlib'],
		image: catordleImg,
		ref: 'https://github.com/samfvv/Catordle.git'
	},
	{
		title: 'CrisisSync',
		description:
			'With a team of 4, built a safety-focused wearable application in JavaScript designed to send and receive geolocated emergency signals during crises. Integrated the ZeppOS API with a custom backend data handling framework to ensure reliable, low-latency communication. Managed the end-to-end hardware and software integration by testing and debugging the application directly on physical wearable devices.',
		tech: ['JavaScript', 'ZeppAPI', 'ZeppOS'],
		image: zeppImg,
		ref: 'https://github.com/tuedolm/calhack2023zeppos.git'
	},
]

function Projects() {
	return (
		<motion.section id="projects" className="w-full py-20 scroll-mt-28" {...revealProps}>
			<div className="mx-auto max-w-6xl px-6 md:px-10 lg:px-16">
				<motion.p
					id="projects-tag"
					className="scroll-mt-28 text-xs font-semibold uppercase tracking-wider text-lavender"
					{...revealProps}
				>
					✶ What I&apos;ve Built
				</motion.p>
				<motion.h2 className="mt-2 mb-12 text-4xl font-bold text-slate-dark" {...revealProps}>
					Projects
				</motion.h2>

				<div className="space-y-8">
					{projects.map((project, index) => {
						const reverseLayout = index % 2 === 1

						return (
							<motion.div
								key={project.title}
								className={`overflow-hidden rounded-2xl border border-lavender/30 bg-white/70 shadow-sm md:flex ${reverseLayout ? 'md:flex-row-reverse' : ''}`}
								whileHover={{
									y: -8,
									scale: 1.015,
								}}
								transition={{
									duration: 0.05,
									ease: 'easeOut',
								}}
								{...revealProps}
							>
								<div className="min-h-[240px] md:w-1/2">
								{project.image ? (
									<img
									src={project.image}
									alt={project.title}
									className="h-full w-full object-cover"
									/>
								) : (
									<div className={`h-full w-full ${project.imageClass}`}>
									<div className="flex h-full w-full items-end p-8">
										<div className="max-w-sm rounded-2xl border border-white/10 bg-white/10 p-4 backdrop-blur-sm">
										<p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/70">
											Project Preview
										</p>
										</div>
									</div>
									</div>
								)}
								</div>

								<div className="hidden w-[2px] bg-purple-400 md:block" />

								<div className="flex md:w-1/2">
									<div className="flex w-full flex-col p-8">
										<h3 className="text-2xl font-bold text-slate-dark">
											{project.title}
										</h3>
										<p className="my-4 text-sm leading-relaxed text-slate-dark/80">
											{project.description}
										</p>
										<div className="mb-6 flex flex-wrap gap-2">
											{project.tech.map((item) => (
												<span
													key={item}
													className="rounded-full bg-lavender/10 px-3 py-1 text-sm font-medium text-lavender-dark"
												>
													{item}
												</span>
											))}
										</div>
										<a
											href={project.ref}
											className="mt-auto inline-flex items-center gap-1 font-semibold text-lavender hover:underline"
										>
											View Github <span aria-hidden="true">→</span>
										</a>
									</div>
								</div>
							</motion.div>
						)
					})}
				</div>
			</div>
		</motion.section>
	)
}

export default Projects
