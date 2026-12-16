import type { CSSProperties } from "react";
import { clsx } from "clsx";
import { LoopVideo } from "./LoopVideo";
import styles from "./VideoGrid.module.css";

export type VideoPreview = {
	/** Caption shown over the preview; also the link's accessible name. */
	title: string;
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
};

/** Items per layout cycle; must match the 4n+k rules in VideoGrid.module.css. */
const CYCLE = 4;

/**
 * Staggered grid of looping previews, alternating left and right. Each one
 * links out to the full video on YouTube.
 *
 * The placement pattern lives in the CSS (one rule per position in a cycle of
 * 4); the only thing passed from here is the cycle index, which the desktop
 * layout needs to compute each item's grid row.
 */
export function VideoGrid({ videos, label }: VideoGridProps) {
	return (
		<section className={styles.section} aria-label={label}>
			<ul className={clsx("container", styles.list)}>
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
							<h2 className={styles.caption}>
								{video.title}
								<span className="visually-hidden">
									{" "}
									(YouTube, se abre en una pestaña nueva)
								</span>
							</h2>
						</a>
					</li>
				))}
			</ul>
		</section>
	);
}
