"use client";

import { useId, useRef } from "react";
import { clsx } from "clsx";
import { YouTubeEmbed, type YouTubeVideo } from "@/app/_components/YouTubeEmbed";
import {
	childrenOf,
	motion,
	revealTimeline,
	useMotion,
} from "@/app/_lib/motion";
import styles from "./Showcase.module.css";

export type ShowcaseProps = {
	heading: string;
	description: string;
	/** Exactly two videos. */
	videos: [YouTubeVideo, YouTubeVideo];
	testimonial: { quote: string; author: string; role?: string };
	/** Desktop: videos on the right, text on the left. Default false. */
	inverted?: boolean;
	/** Heading level for `heading`, to fit the surrounding outline. */
	headingLevel?: "h2" | "h3";
};

/**
 * Two-column work sample: videos on one side, description + testimonial on
 * the other. `inverted` only swaps the grid columns, so the DOM, reading and
 * tab order stay the same (videos, then text) in both variants.
 */
export function Showcase({
	heading,
	description,
	videos,
	testimonial,
	inverted = false,
	headingLevel: Heading = "h3",
}: ShowcaseProps) {
	const headingId = useId();
	const containerRef = useRef<HTMLElement>(null);
	const videosRef = useRef<HTMLDivElement>(null);
	const textRef = useRef<HTMLDivElement>(null);

	useMotion(containerRef, {
		full: () => {
			revealTimeline(containerRef.current).from(
				[...childrenOf(videosRef.current), textRef.current],
				{ autoAlpha: 0, y: motion.y, stagger: motion.stagger.items },
			);
		},
	});

	return (
		<section
			data-reveal
			ref={containerRef}
			className={clsx("container", styles.showcase, inverted && styles.inverted)}
			aria-labelledby={headingId}
		>
			<div ref={videosRef} className={clsx("subgrid", styles.videos)}>
				{videos.map((video) => (
					<YouTubeEmbed key={video.id} video={video} className={styles.video} />
				))}
			</div>

			<div ref={textRef} className={clsx("subgrid", styles.text)}>
				<Heading id={headingId} className={styles.heading}>
					{heading}
				</Heading>
				<p className={styles.description}>{description}</p>

				<figure className={styles.testimonial}>
					<blockquote className={styles.quote}>
						<p>{testimonial.quote}</p>
					</blockquote>
					<figcaption className={styles.caption}>
						{testimonial.author}
						{testimonial.role && `, ${testimonial.role}`}
					</figcaption>
				</figure>
			</div>
		</section>
	);
}
