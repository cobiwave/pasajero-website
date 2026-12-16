import { VideoGrid, type VideoPreview } from "./_components/VideoGrid";

/*
  Placeholder content: every preview uses the same loop until the real clips
  exist. Drop each clip in /public/videos and point `src` (and `poster`) at it.
  `captionSize` is set by hand on a few items for now; it will become an
  authorable field once the videos come from Payload CMS.

  The grid loops endlessly (`loop`), so the home page has no end and no footer.
  Any number of videos works: VideoGrid repeats them up to a whole layout cycle.
*/
const placeholder = {
	src: "/videos/placeholder.mp4",
	poster: "/videos/placeholder.webp",
};

const videos: VideoPreview[] = [
	{
		title: "Tiempo",
		youtubeId: "O7Vcb10u-7M",
		captionSize: "large",
		...placeholder,
	},
	{ title: "Leoylan", youtubeId: "8PNkJbSEhr4", ...placeholder },
	{ title: "Tiempo", youtubeId: "O7Vcb10u-7M", ...placeholder },
	{
		title: "Leoylan",
		youtubeId: "8PNkJbSEhr4",
		captionSize: "large",
		...placeholder,
	},
	{
		title: "Tiempo",
		youtubeId: "O7Vcb10u-7M",
		captionSize: "large",
		...placeholder,
	},
	{ title: "Leoylan", youtubeId: "8PNkJbSEhr4", ...placeholder },
];

export default function Home() {
	return (
		<main>
			<h1 className="visually-hidden">PASAJERO STUDIO</h1>
			<VideoGrid label="Videos" videos={videos} loop />
		</main>
	);
}
