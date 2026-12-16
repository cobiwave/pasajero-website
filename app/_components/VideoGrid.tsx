"use client";

import { useEffect, useRef, type CSSProperties, type RefObject } from "react";
import { clsx } from "clsx";
import { useLenis } from "lenis/react";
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

/** Caption size variants; `small` is the default. */
export type CaptionSize = "small" | "large";

export type VideoPreview = {
	/** Caption shown over the preview; also the link's accessible name. */
	title: string;
	/** Caption size: `small` (lead, default) or `large` (heading). */
	captionSize?: CaptionSize;
	/** YouTube video ID (the `v=` value in a watch URL) the preview links to. */
	youtubeId: string;
	/** Short muted .mp4 loop under /public. */
	src: string;
	poster?: string;
};

type VideoGridProps = {
	videos: VideoPreview[];
	/** Accessible name of the section. */
	label: string;
	/** Repeat the grid endlessly as the page scrolls down (see `useScrollLoop`). */
	loop?: boolean;
};

/** Items per layout cycle; must match the 4n+k rules in VideoGrid.module.css. */
const CYCLE = 4;

/**
 * Caption parallax range, in % of the caption's own height, either side of its
 * rest position (straddling the video's bottom edge). Above 50 it fully leaves
 * the video at the start and fully enters it at the end.
 */
const CAPTION_TRAVEL = 100;

const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : a);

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
export function VideoGrid({ videos, label, loop = false }: VideoGridProps) {
	const sectionRef = useRef<HTMLElement>(null);
	const listRef = useRef<HTMLUListElement>(null);

	// Loop: one "block" holds as many copies of `videos` as it takes to end on
	// a whole layout cycle (6 videos -> 2 copies = 12 items, 3 cycles), so the
	// block that follows it lays out exactly like the first one. The list
	// renders two blocks; useScrollLoop jumps back by one block when the second
	// one reaches the top of the viewport.
	const blockSize = videos.length * (CYCLE / gcd(videos.length, CYCLE));
	const items = loop
		? Array.from({ length: blockSize * 2 }, (_, i) => videos[i % videos.length])
		: videos;
	useScrollLoop(listRef, loop ? blockSize : 0);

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
			data-scroll-loop={loop || undefined}
		>
			<ul ref={listRef} className={clsx("container", styles.list)}>
				{items.map((video, index) => {
					// Copies exist only for the loop: hidden from screen readers and
					// skipped by Tab, but still clickable (unlike `inert`).
					const isCopy = index >= videos.length;
					return (
						<li
							key={`${video.youtubeId}-${index}`}
							className={styles.item}
							style={{ "--cycle": Math.floor(index / CYCLE) } as CSSProperties}
							aria-hidden={isCopy || undefined}
						>
							<a
								className={styles.link}
								tabIndex={isCopy ? -1 : undefined}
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
										video.captionSize === "large" && styles.captionLarge,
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
					);
				})}
			</ul>

			<CursorTooltip containerRef={listRef} targetSelector={`.${styles.link}`}>
				YouTube
			</CursorTooltip>
		</section>
	);
}

/**
 * Endless downward scroll over a list that renders the same block of items
 * twice. When the second block's first item reaches the top of the viewport,
 * the page jumps back by one block length: the viewport shows identical
 * content before and after, so the jump is invisible. Scrolling up stops at
 * the top of the page as usual.
 *
 * The jump goes through Lenis (`immediate`), so its smoothed state stays in
 * sync, and any glide still pending from the wheel is re-issued from the new
 * position, like one more wheel tick, so the scroll doesn't stall at the seam.
 * ScrollTrigger is updated on the same Lenis scroll event (see SmoothScroll),
 * so the caption parallax lands on the same values.
 *
 * Pass `blockSize` 0 to turn it off.
 */
function useScrollLoop(
	listRef: RefObject<HTMLUListElement | null>,
	blockSize: number,
) {
	// Page offsets, measured on resize rather than on every scroll frame.
	const seam = useRef({ start: 0, period: 0 });

	useEffect(() => {
		const list = listRef.current;
		if (!list || !blockSize) return;

		const measure = () => {
			const first = list.children[0];
			const copy = list.children[blockSize];
			if (!first || !copy) return;
			const top = (el: Element) => el.getBoundingClientRect().top + window.scrollY;
			const start = top(copy);
			seam.current = { start, period: start - top(first) };
		};

		const observer = new ResizeObserver(measure);
		observer.observe(list);
		return () => observer.disconnect();
	}, [listRef, blockSize]);

	useLenis(
		(lenis) => {
			const { start, period } = seam.current;
			if (!blockSize || period <= 0 || lenis.scroll < start) return;

			const glide = lenis.targetScroll - lenis.animatedScroll;
			lenis.scrollTo(lenis.scroll - period, { immediate: true, force: true });
			if (glide !== 0) {
				const { lerp, duration, easing } = lenis.options;
				lenis.scrollTo(lenis.targetScroll + glide, {
					programmatic: false,
					lerp,
					duration,
					easing,
				});
			}
		},
		[blockSize],
	);
}
