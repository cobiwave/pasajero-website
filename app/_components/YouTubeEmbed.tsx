import { clsx } from "clsx";
import styles from "./YouTubeEmbed.module.css";

/** `id` is the YouTube video ID (the `v=` value in a watch URL). */
export type YouTubeVideo = { id: string; title: string };

type YouTubeEmbedProps = {
	video: YouTubeVideo;
	className?: string;
};

/**
 * Privacy-enhanced (youtube-nocookie) embed in a 16:9 box. The placeholder
 * background shows until the iframe paints; `loading="lazy"` defers it until
 * it nears the viewport.
 */
export function YouTubeEmbed({ video, className }: YouTubeEmbedProps) {
	return (
		<div className={clsx(styles.embed, className)}>
			<iframe
				className={styles.frame}
				src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(video.id)}`}
				title={video.title}
				loading="lazy"
				allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
				referrerPolicy="strict-origin-when-cross-origin"
				allowFullScreen
			/>
		</div>
	);
}
