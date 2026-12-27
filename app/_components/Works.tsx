"use client";

import { useId, useRef } from "react";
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
	/** Section title. Default "Trabajos". */
	heading?: string;
	/** "h1" when the list is the whole page; the Showcases then use h2. */
	headingLevel?: "h1" | "h2";
};

/**
 * A heading ("Trabajos" by default) followed by full-width Showcase blocks.
 * Each Showcase is its own .container, so this wrapper is not one; only the
 * header is.
 */
export function Works({
	showcases,
	heading = "Trabajos",
	headingLevel: Heading = "h2",
}: WorksProps) {
	const headingId = useId();
	const showcaseHeadingLevel = Heading === "h1" ? "h2" : "h3";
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
		<section className={styles.works} aria-labelledby={headingId}>
			<div data-reveal ref={headerRef} className="container">
				<Heading ref={headingRef} id={headingId} className={section.heading}>
					{heading}
				</Heading>
			</div>

			<div className={styles.showcases}>
				{showcases.map((showcase) => (
					<Showcase
						key={`${showcase.eyebrow ?? ""}-${showcase.heading}`}
						headingLevel={showcaseHeadingLevel}
						{...showcase}
					/>
				))}
			</div>
		</section>
	);
}
