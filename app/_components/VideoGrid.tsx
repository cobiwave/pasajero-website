"use client";

import { useRef, type CSSProperties } from "react";
import { clsx } from "clsx";
import {
	childrenOf,
	motion,
	useMotion,
	gsap,
	ScrollTrigger,
} from "@/app/_lib/motion";
import { CursorTooltip } from "./CursorTooltip";
import { LoopVideo } from "./LoopVideo";
import styles from "./VideoGrid.module.css";

/** Caption size variants; `large` is the default. */
export type CaptionSize = "small" | "large";

export type VideoPreview = {
	/** Caption shown over the preview; also the link's accessible name. */
	title: string;
	/** Caption size: `large` (heading, default) or `small` (lead). */
	captionSize?: CaptionSize;
	/** YouTube video ID (the `v=` value in a watch URL) the preview links to. */
	youtubeId: string;
	/** URL of a short muted .mp4 loop. Without it only the poster shows. */
	src?: string;
	poster?: string;
};

type VideoGridProps = {
	videos: VideoPreview[];
	/** Accessible name of the section. */
	label: string;
};

/** Items per layout cycle; must match the 4n+k rules in VideoGrid.module.css. */
const CYCLE = 4;

/**
 * Caption parallax range, in % of the caption's own height, either side of its
 * rest position (straddling the video's bottom edge). Above 50 it fully leaves
 * the video at the start and fully enters it at the end.
 */
const CAPTION_TRAVEL = 100;

/**
 * Staggered grid of looping previews, alternating left and right. Each one
 * links out to the full video on YouTube.
 *
 * The placement pattern lives in the CSS (one rule per position in a cycle of
 * 4); the only thing passed from here is the cycle index, which the desktop
 * layout needs to compute each item's grid row.
 *
 * Items fade up in batches (ScrollTrigger.batch): those that enter the
 * viewport together reveal in one staggered tween. The first batch, already in
 * view on load, waits `motion.afterHeader` so the header reveals first; later
 * batches play as soon as they scroll in. The tweens target the video and the
 * caption's inner text, never .item or .link: a transform or opacity there
 * would create a stacking context and break the caption's mix-blend-mode (see
 * VideoGrid.module.css).
 *
 * Each caption also has its own scroll parallax: a scrubbed tween of the
 * `--caption-shift` custom property (read by `translate` in the CSS) carries
 * it from below the video to inside it while the item crosses the viewport,
 * straddling the edge at the midpoint. It moves .caption itself, which is the
 * blended element, so the blend still works.
 */
export function VideoGrid({ videos, label }: VideoGridProps) {
	const sectionRef = useRef<HTMLElement>(null);
	const listRef = useRef<HTMLUListElement>(null);

	useMotion(sectionRef, {
		full: () => {
			const items = childrenOf(listRef.current);

			// Video + texto del caption de cada <li>, en orden.
			const targetsOf = (lis: Element[]) =>
				lis.flatMap((li) => [
					li.querySelector(`.${styles.video}`),
					li.querySelector(`.${styles.captionText}`),
				]);

			// 1. Estado inicial, aplicado ya (antes de que useMotion revele la sección).
			gsap.set(targetsOf(items), { autoAlpha: 0, y: motion.y });

			// 2. Animar por grupos a medida que entran.
			let isFirstBatch = true;
			ScrollTrigger.batch(items, {
				start: "top 75%",
				once: true,
				onEnter: (batch) => {
					gsap.to(targetsOf(batch), {
						autoAlpha: 1,
						y: 0,
						duration: motion.duration,
						ease: motion.ease,
						stagger: motion.stagger.items,
						delay: isFirstBatch ? motion.afterHeader : 0,
						clearProps: "opacity,visibility,transform",
					});
					isFirstBatch = false;
				},
			});

			// 3. Parallax del caption: cruza el borde inferior del video mientras
			// el item atraviesa el viewport (mitad dentro, mitad fuera en el centro).
			items.forEach((li) => {
				gsap.fromTo(
					li.querySelector(`.${styles.caption}`),
					{ "--caption-shift": `${CAPTION_TRAVEL}%` },
					{
						"--caption-shift": `${-CAPTION_TRAVEL}%`,
						ease: "none",
						scrollTrigger: {
							trigger: li,
							start: "top bottom",
							end: "bottom top",
							scrub: true,
						},
					},
				);
			});
		},
	});

	return (
		<section
			data-reveal
			ref={sectionRef}
			className={styles.section}
			aria-label={label}
		>
			<ul ref={listRef} className={clsx("container", styles.list)}>
				{videos.map((video, index) => (
					<li
						key={`${video.youtubeId}-${index}`}
						className={styles.item}
						style={{ "--cycle": Math.floor(index / CYCLE) } as CSSProperties}
					>
						<a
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
							<h2
								className={clsx(
									styles.caption,
									video.captionSize !== "small" && styles.captionLarge,
								)}
							>
								<span className={styles.captionText}>
									{video.title}
									<span className="visually-hidden">
										{" "}
										(YouTube, se abre en una pestaña nueva)
									</span>
								</span>
							</h2>
						</a>
					</li>
				))}
			</ul>

			<CursorTooltip containerRef={listRef} targetSelector={`.${styles.link}`}>
				YouTube
			</CursorTooltip>
		</section>
	);
}
