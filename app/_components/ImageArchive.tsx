"use client";

import { useRef } from "react";
import Image from "next/image";
import { clsx } from "clsx";
import { cloudinaryLoader } from "@/app/_lib/cloudinary-loader";
import {
	childrenOf,
	gsap,
	motion,
	ScrollTrigger,
	useGSAP,
	useMotion,
} from "@/app/_lib/motion";
import styles from "./ImageArchive.module.css";

export type ArchiveImage = {
	/**
	 * Cloudinary delivery URL; `cloudinaryLoader` adds the size and format
	 * for each srcset entry. The grid crops the photo to 2:3.
	 */
	src: string;
	/** Describes the photo; also names its zoom button. */
	alt: string;
	/** Intrinsic size of the delivered photo, in px. */
	width: number;
	height: number;
	/** Tiny base64 copy shown blurred while the photo loads. */
	blurDataURL: string;
	/**
	 * The original photo is landscape. Cloudinary delivers it rotated 90°
	 * clockwise so it stands upright in the grid; the zoom turns it back.
	 */
	landscape: boolean;
};

type ImageArchiveProps = {
	images: ArchiveImage[];
	/** Accessible name of the section. */
	label: string;
};

/** Images per desktop row: the first row loads eagerly. */
const ROW = 4;

/** Short pause before the image moves, on zoom in and zoom out (s). */
const ZOOM_DELAY = 0.15;

/**
 * Zoom curve: a slow start, a fast middle and a hard stop, so the photo
 * "snaps" into place instead of drifting in on a long tail like expo.out.
 */
const ZOOM_EASE = "expo.inOut";

/** Duration of the zoom, in and out (s). */
const ZOOM_DURATION = 0.6;

/** Fade of the dimmed background (s). */
const DIM_DURATION = 0.6;

/*
  `sizes` covers the zoomed size, not the thumbnail: the zoom scales the same
  <img> with a transform, so it must already hold enough pixels for it (the
  zoom stage is ~full width on mobile, ~3/4 on tablet, ~1/3 on desktop).
*/
const SIZES = "(min-width: 75em) 40vw, (min-width: 48em) 75vw, 100vw";

/*
  A landscape photo zooms turned back to horizontal (tablet and desktop), so
  its <img> grows to about the stage's height instead of its width.
*/
const LANDSCAPE_SIZES =
	"(min-width: 75em) 60vw, (min-width: 48em) 75vw, 100vw";

/**
 * Where a zoomed landscape photo turns back to horizontal. On mobile it stays
 * upright: the visitor can turn the phone instead.
 */
const ROTATE_QUERY = "(min-width: 48em)";

/** Turn that undoes Cloudinary's `a_90` (deg). */
const LANDSCAPE_ROTATION = -90;

/**
 * Grid of photos (2 per row, 4 on desktop). Clicking one zooms it: the
 * background dims to half, the page stops scrolling (like the open mobile
 * menu) and, after a short pause, the photo glides to the center of the
 * viewport and grows to fit it. Any click, on the photo or anywhere else, or
 * Escape, sends it back to its place after the same pause.
 *
 * The zoom is a transform on the photo's button (`.frame`), relative to its
 * own <li>, so the way back is always `x: 0, y: 0, scale: 1, rotation: 0`.
 * On tablet and desktop a landscape photo (`data-orientation="landscape"`
 * on its <li>, from Cloudinary's size) also turns from upright in the grid
 * to horizontal while it zooms, and back on close. Its target is
 * `.stage`, a fixed box laid out in CSS with the grid tokens, inside the
 * dimming overlay. The state lives in `data-zoom` attributes ("open" /
 * "closing") on the <li> and the section, written directly so a click never
 * re-renders React; the CSS reads them for the stacking order, the cursors
 * and the scroll lock.
 *
 * Photos fade up in batches as they scroll in, as in VideoGrid. The reveal
 * animates the <img>, the zoom its button, so they never fight.
 */
export function ImageArchive({ images, label }: ImageArchiveProps) {
	const sectionRef = useRef<HTMLElement>(null);
	const listRef = useRef<HTMLUListElement>(null);
	const overlayRef = useRef<HTMLDivElement>(null);
	const stageRef = useRef<HTMLDivElement>(null);

	useMotion(sectionRef, {
		full: () => {
			const items = childrenOf(listRef.current);
			const imagesOf = (lis: Element[]) =>
				lis.map((li) => li.querySelector(`.${styles.image}`));

			gsap.set(imagesOf(items), { autoAlpha: 0, y: motion.y });

			let isFirstBatch = true;
			ScrollTrigger.batch(items, {
				start: "top 90%",
				once: true,
				onEnter: (batch) => {
					gsap.to(imagesOf(batch), {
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
		},
	});

	// Zoom. Listeners sit on the document because a click anywhere closes it.
	useGSAP(
		(_, contextSafe) => {
			const section = sectionRef.current;
			const list = listRef.current;
			const overlay = overlayRef.current;
			const stage = stageRef.current;
			if (!section || !list || !overlay || !stage || !contextSafe) return;

			/** The zoomed <li>, if any. */
			let active: HTMLElement | null = null;

			const frameOf = (li: HTMLElement) =>
				li.querySelector<HTMLElement>(`.${styles.frame}`)!;

			// Reduced motion: same states, no movement.
			const speed = () =>
				window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 1;

			/**
			 * Transform that centers the <li>'s box on the stage, scaled to fit.
			 * A landscape photo also turns back to horizontal on tablet and
			 * desktop, so its box fits the stage with width and height swapped.
			 */
			const fit = (li: HTMLElement) => {
				const from = li.getBoundingClientRect();
				const to = stage.getBoundingClientRect();
				const turn =
					li.dataset.orientation === "landscape" &&
					window.matchMedia(ROTATE_QUERY).matches;
				const [width, height] = turn
					? [from.height, from.width]
					: [from.width, from.height];
				return {
					x: to.left + to.width / 2 - (from.left + from.width / 2),
					y: to.top + to.height / 2 - (from.top + from.height / 2),
					scale: Math.min(to.width / width, to.height / height),
					rotation: turn ? LANDSCAPE_ROTATION : 0,
				};
			};

			const open = contextSafe((li: HTMLElement) => {
				active = li;
				const frame = frameOf(li);
				const s = speed();
				section.dataset.zoom = "open";
				li.dataset.zoom = "open";
				frame.setAttribute("aria-pressed", "true");

				gsap.to(overlay, {
					autoAlpha: 1,
					duration: DIM_DURATION * s,
					ease: "power2.out",
					overwrite: true,
				});

				// Measured when the tween starts, after the pause: by then the scroll
				// lock has stopped any Lenis glide that was still running.
				let target: ReturnType<typeof fit> | undefined;
				const to = () => (target ??= fit(li));
				gsap.to(frame, {
					x: () => to().x,
					y: () => to().y,
					scale: () => to().scale,
					rotation: () => to().rotation,
					delay: ZOOM_DELAY * s,
					duration: ZOOM_DURATION * s,
					ease: ZOOM_EASE,
					overwrite: true,
				});
			});

			const close = contextSafe(() => {
				const li = active;
				if (!li) return;
				active = null;
				const frame = frameOf(li);
				const s = speed();
				section.dataset.zoom = "closing";
				li.dataset.zoom = "closing";
				frame.setAttribute("aria-pressed", "false");

				gsap.to(overlay, {
					autoAlpha: 0,
					delay: ZOOM_DELAY * s,
					duration: DIM_DURATION * s,
					ease: "power2.out",
					overwrite: true,
				});
				gsap.to(frame, {
					x: 0,
					y: 0,
					scale: 1,
					rotation: 0,
					delay: ZOOM_DELAY * s,
					duration: ZOOM_DURATION * s,
					ease: ZOOM_EASE,
					overwrite: true,
					clearProps: "transform",
					onComplete: () => {
						delete li.dataset.zoom;
						// Another photo may have opened meanwhile: keep its state.
						if (!active) delete section.dataset.zoom;
					},
				});
			});

			const onClick = (event: MouseEvent) => {
				if (active) {
					close();
					return;
				}
				const frame =
					event.target instanceof Element &&
					event.target.closest(`.${styles.frame}`);
				const li = frame && list.contains(frame) && frame.closest("li");
				if (li) open(li);
			};

			const onKeyDown = (event: KeyboardEvent) => {
				if (event.key === "Escape") close();
			};

			// Keep the open photo fitted to the new viewport.
			const onResize = contextSafe(() => {
				if (active)
					gsap.set(frameOf(active), { ...fit(active), overwrite: true });
			});

			document.addEventListener("click", onClick);
			document.addEventListener("keydown", onKeyDown);
			window.addEventListener("resize", onResize);
			return () => {
				document.removeEventListener("click", onClick);
				document.removeEventListener("keydown", onKeyDown);
				window.removeEventListener("resize", onResize);
			};
		},
		{ scope: sectionRef },
	);

	return (
		<section
			data-reveal
			ref={sectionRef}
			className={styles.section}
			aria-label={label}
		>
			<ul ref={listRef} className={clsx("container", styles.list)}>
				{images.map((image, index) => (
					<li
						key={`${image.src}-${index}`}
						className={styles.item}
						data-orientation={image.landscape ? "landscape" : "portrait"}
					>
						<button
							type="button"
							className={styles.frame}
							aria-label={`Ampliar: ${image.alt}`}
							aria-pressed={false}
						>
							<Image
								className={styles.image}
								loader={cloudinaryLoader}
								src={image.src}
								alt=""
								width={image.width}
								height={image.height}
								sizes={image.landscape ? LANDSCAPE_SIZES : SIZES}
								placeholder="blur"
								blurDataURL={image.blurDataURL}
								loading={index < ROW ? "eager" : undefined}
							/>
						</button>
					</li>
				))}
			</ul>

			<div ref={overlayRef} className={styles.overlay} aria-hidden="true">
				<div ref={stageRef} className={styles.stage} />
			</div>
		</section>
	);
}
