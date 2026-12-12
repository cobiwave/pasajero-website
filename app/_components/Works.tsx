"use client";

import { useRef } from "react";
import {
	motion,
	revealTimeline,
	splitWords,
	useMotion,
} from "@/app/_lib/motion";
import { Showcase, type ShowcaseProps } from "./Showcase";
import section from "./Section.module.css";
import styles from "./Works.module.css";

type WorksProps = {
	showcases: ShowcaseProps[];
};

/**
 * "Trabajos": an h2 followed by full-width Showcase blocks. Each Showcase is
 * its own .container, so this wrapper is not one; only the header is.
 */
export function Works({ showcases }: WorksProps) {
	const headerRef = useRef<HTMLDivElement>(null);
	const headingRef = useRef<HTMLHeadingElement>(null);

	// Scoped to the header only: the Showcases reveal on their own triggers.
	useMotion(headerRef, {
		full: () => {
			const split = splitWords(headingRef.current);

			revealTimeline(headerRef.current).from(split.words, {
				yPercent: motion.maskOffset,
				stagger: motion.stagger.words,
			});
		},
	});

	return (
		<section className={styles.works} aria-labelledby="trabajos-title">
			<div data-reveal ref={headerRef} className="container">
				<h2 ref={headingRef} id="trabajos-title" className={section.heading}>
					Trabajos
				</h2>
			</div>

			<div className={styles.showcases}>
				{showcases.map((showcase) => (
					<Showcase key={showcase.heading} {...showcase} />
				))}
			</div>
		</section>
	);
}
