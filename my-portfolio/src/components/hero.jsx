import { motion } from 'framer-motion'
import profileImage from '../assets/profileIMG.jpg'



function Hero() {
	return (
		<section
			id="home"
			className="flex min-h-screen w-full items-center px-6 py-20 md:px-10 lg:px-16"
		>
				<div className="mx-auto flex w-full max-w-5xl flex-col items-center gap-8 md:flex-row md:gap-10">
					<motion.div
						initial={{ y: -22, opacity: 0, scale: 0.97 }}
						animate={{ y: 0, opacity: 1, scale: 1 }}
						transition={{ type: 'spring', stiffness: 120, damping: 20 }}
						className="relative w-full max-w-[300px] flex-shrink-0 md:max-w-[320px]"
					>
						<div className="overflow-hidden rounded-[24px] border border-lavender bg-white/40 shadow-lg ">
							<img
								src={profileImage}
								alt="Portrait illustration for Samantha Fu"
								className="aspect-[4/5] w-full object-cover"
							/>
						</div>
					</motion.div>

					<motion.div
						initial={{ y: -50, opacity: 0 }}
						animate={{ y: 0, opacity: 1 }}
						transition={{ type: 'spring', stiffness: 100, damping: 30, delay: 0.2 }}
						className="flex w-full flex-col gap-4 text-center md:ml-8 md:text-left lg:ml-25"
					>
						<p className="text-xs font-semibold tracking-wide text-lavender sm:text-sm">
							✶ Hi, I&apos;m
						</p>
						<h1 className="text-4xl font-bold tracking-tight text-slate-dark sm:text-5xl">
							Samantha Fu
						</h1>
						<p className="w-fit rounded-full border border-lavender/20 bg-lavender/10 px-3 py-1 text-sm font-medium text-lavender-dark">
  							Software Developer
						</p>
						<p className="max-w-xl text-sm leading-6 text-slate-dark/80 sm:text-base sm:leading-7">
							Computer Science graduate with a passion for web development and 
							exploring machine learning techniques. Open to
							internships and research opportunities.
						</p>

						<div className="flex flex-col gap-5.5 pt-1 sm:flex-row sm:justify-center md:justify-start">
							<a
							href="#projects-tag"
							className="inline-flex items-center justify-center rounded-full bg-lavender px-5 py-2.5 text-sm font-semibold text-white shadow-md transition-opacity hover:opacity-90"
							>
							View Projects
							</a>

							<a
							href="#contact-tag"
							className="inline-flex items-center justify-center rounded-full border border-lavender px-5 py-2.5 text-sm font-semibold text-slate-dark transition-opacity hover:opacity-80"
							>
							Contact Me
							</a>
						</div>
					</motion.div>
				</div>
			</section>
	)
}

export default Hero
