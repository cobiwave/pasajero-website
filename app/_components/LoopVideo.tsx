"use client";

import { useEffect, useRef } from "react";

const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

type LoopVideoProps = {
	/** Without it only the poster shows. */
	src?: string;
	poster?: string;
	className?: string;
};

/*
  Decorative muted loop (a preview, not the video itself). There is no
  `autoPlay` attribute on purpose: it plays from JS only while it is on screen
  and the user has not asked for reduced motion, so a page of previews never
  decodes off-screen clips, and reduced-motion users only see the poster.
  `preload="none"` defers the download until the first play().
*/
export function LoopVideo({ src, poster, className }: LoopVideoProps) {
	const ref = useRef<HTMLVideoElement>(null);

	useEffect(() => {
		const video = ref.current;
		if (!video || !src) return;

		const query = window.matchMedia(REDUCED_MOTION);
		let inView = false;

		const sync = () => {
			if (inView && !query.matches) {
				// play() rejects if the browser blocks autoplay; the poster stays.
				video.play().catch(() => {});
			} else {
				video.pause();
			}
		};

		const observer = new IntersectionObserver(([entry]) => {
			inView = entry.isIntersecting;
			sync();
		});

		observer.observe(video);
		query.addEventListener("change", sync);
		return () => {
			observer.disconnect();
			query.removeEventListener("change", sync);
		};
	}, [src]);

	return (
		<video
			ref={ref}
			className={className}
			poster={poster}
			muted
			loop
			playsInline
			preload="none"
			aria-hidden="true"
			tabIndex={-1}
		>
			{src && <source src={src} type="video/mp4" />}
		</video>
	);
}
