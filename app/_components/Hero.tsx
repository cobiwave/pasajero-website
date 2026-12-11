"use client";

import { useRef } from "react";
import { clsx } from "clsx";
import {
	motion,
	revealTimeline,
	splitWords,
	useMotion,
} from "@/app/_lib/motion";
import styles from "./Hero.module.css";
import { HeroVideo } from "./HeroVideo";

export function Hero() {
	const containerRef = useRef<HTMLElement>(null);
	const titleRef = useRef<HTMLHeadingElement>(null);
	const introRef = useRef<HTMLParagraphElement>(null);

	useMotion(containerRef, {
		full: () => {
			const split = splitWords(titleRef.current);

			// Starts 0.2s in, right after SiteHeader (wordmark, nav, socials) begins.
			revealTimeline()
				.from(
					split.words,
					{ yPercent: motion.maskOffset, stagger: motion.stagger.words },
					0.2,
				)
				.from(introRef.current, { autoAlpha: 0, y: motion.y }, "<0.5");
		},
	});

	return (
		<section
			data-reveal
			ref={containerRef}
			className={styles.hero}
			aria-labelledby="hero-title"
		>
			<HeroVideo className={styles.video} />

			{/* Full-bleed media lives on the section; the grid lives inside. */}
			<div className={clsx("container", styles.content)}>
				<h1 ref={titleRef} id="hero-title" className={styles.title}>
					El portal de la eternidad efímera.
				</h1>

				<p ref={introRef} className={styles.intro}>
					Un espacio independiente de fotografía, cine y conversación. Obras
					originales y entrevistas con las personas, los lugares y las
					subculturas que viven entre lo fugaz y lo eterno.
				</p>
			</div>
		</section>
	);
}
