"use client";

import { useId, useRef } from "react";
import { clsx } from "clsx";
import { CursorTooltip } from "./CursorTooltip";
import { LoopVideo } from "./LoopVideo";
import type { VideoPreview } from "./VideoGrid";
import {
	childrenOf,
	motion,
	revealTimeline,
	useMotion,
} from "@/app/_lib/motion";
import styles from "./Showcase.module.css";

export type ShowcaseProps = {
	heading: string;
	/** Small line above the heading, part of it for screen readers (e.g. "Ep. 1"). */
	eyebrow?: string;
	description: string;
	/** Muted loop preview that links out to the full video on YouTube. */
	videos: [VideoPreview];
	testimonial?: { quote: string; author: string; role?: string };
	/** Desktop: video on the right, text on the left. Default false. */
	inverted?: boolean;
	/** Heading level for `heading`, to fit the surrounding outline. */
	headingLevel?: "h2" | "h3";
};

/**
 * Two-column work sample: a looping preview (linking to YouTube) on one side,
 * description (+ optional testimonial) on the other. `inverted` only swaps the grid columns, so the DOM, reading and
 * tab order stay the same (video, then text) in both variants.
 */
export function Showcase({
	heading,
	eyebrow,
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
			className={clsx(
				"container",
				styles.showcase,
				inverted && styles.inverted,
			)}
			aria-labelledby={headingId}
		>
			<div ref={videosRef} className={clsx("subgrid", styles.videos)}>
				{videos.map((video) => (
					<a
						key={video.youtubeId}
						className={styles.link}
						href={`https://www.youtube.com/watch?v=${encodeURIComponent(video.youtubeId)}`}
						target="_blank"
						rel="noopener noreferrer"
					>
						<LoopVideo
							className={styles.video}
							src={video.src}
							poster={video.poster}
						/>
						<span className="visually-hidden">
							{video.title} (YouTube, se abre en una pestaña nueva)
						</span>
					</a>
				))}
			</div>

			<div ref={textRef} className={clsx("subgrid", styles.text)}>
				<Heading id={headingId} className={styles.heading}>
					{eyebrow && <span className={styles.eyebrow}>{eyebrow} </span>}
					{heading}
				</Heading>
				<p className={styles.description}>{description}</p>

				{testimonial && (
					<figure className={styles.testimonial}>
						<blockquote className={styles.quote}>
							<p>{testimonial.quote}</p>
						</blockquote>
						<figcaption className={styles.caption}>
							{testimonial.author}
							{testimonial.role && `, ${testimonial.role}`}
						</figcaption>
					</figure>
				)}
			</div>

			{/* Outside .videos: the reveal transforms its children, and a
			    transformed ancestor would break the tooltip's position: fixed. */}
			<CursorTooltip
				containerRef={videosRef}
				targetSelector={`.${styles.link}`}
			>
				YouTube
			</CursorTooltip>
		</section>
	);
}
