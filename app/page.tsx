import { VideoGrid, type VideoPreview } from "./_components/VideoGrid";

/*
  Placeholder content: every preview uses the same loop until the real clips
  exist. Drop each clip in /public/videos and point `src` (and `poster`) at it.
*/
const placeholder = {
	src: "/videos/placeholder.mp4",
	poster: "/videos/placeholder.webp",
};

const videos: VideoPreview[] = [
	{ title: "Tiempo — Nero Baruta", youtubeId: "O7Vcb10u-7M", ...placeholder },
	{ title: "Leoylan Montesinos", youtubeId: "8PNkJbSEhr4", ...placeholder },
	{ title: "Tiempo — Nero Baruta", youtubeId: "O7Vcb10u-7M", ...placeholder },
	{ title: "Leoylan Montesinos", youtubeId: "8PNkJbSEhr4", ...placeholder },
	{ title: "Tiempo — Nero Baruta", youtubeId: "O7Vcb10u-7M", ...placeholder },
	{ title: "Leoylan Montesinos", youtubeId: "8PNkJbSEhr4", ...placeholder },
];

export default function Home() {
	return (
		<main>
			<h1 className="visually-hidden">PASAJERO STUDIO</h1>
			<VideoGrid label="Videos" videos={videos} />
		</main>
	);
}
