import { VideoGrid, type VideoPreview } from "./_components/VideoGrid";

/*
  Placeholder content: every preview uses the same loop until the real clips
  exist. Drop each clip in /public/videos and point `src` (and `poster`) at it.
  Captions are large by default; set `captionSize: "small"` on an item to
  shrink it. It will become an authorable field once the videos come from Payload CMS.
*/
const placeholder = {
	src: "/videos/placeholder.mp4",
	poster: "/videos/placeholder.webp",
};

const videos: VideoPreview[] = [
	{
		title: "REUNIÓN",
		youtubeId: "57-bVPrPZt8",
		src: "/videos/reunion/PREVIEW_VIDEO.mp4",
		poster: "/videos/reunion/PREVIEW_IMG.webp",
	},
	{
		title: "VIAJERO",
		youtubeId: "mYXHtcN0yiY",
		src: "/videos/viajero/PREVIEW_VIDEO.mp4",
		poster: "/videos/viajero/PREVIEW_IMG.webp",
	},
	{
		title: "REWIND",
		youtubeId: "ARjwoqnlPvc",
		src: "/videos/rewind/PREVIEW_VIDEO.mp4",
		poster: "/videos/rewind/PREVIEW_IMG.webp",
	},
	{
		title: "RAÍCES",
		youtubeId: "2VXsfjRqW1I",
		src: "/videos/raices/PREVIEW_VIDEO.mp4",
		poster: "/videos/raices/PREVIEW_IMG.webp",
	},
	{
		title: "ALMA DO MAR",
		youtubeId: "g3f-LC6mlbM",
		src: "/videos/alma-do-mar/PREVIEW_VIDEO.mp4",
		poster: "/videos/alma-do-mar/PREVIEW_IMG.webp",
	},
	{
		title: "CONEXIONES",
		youtubeId: "xmQs5HwChZA",
		src: "/videos/conexiones/PREVIEW_VIDEO.mp4",
		poster: "/videos/conexiones/PREVIEW_IMG.webp",
	},
];

export default function Home() {
	return (
		<main>
			<h1 className="visually-hidden">PASAJERO STUDIO</h1>
			<VideoGrid label="Videos" videos={videos} />
		</main>
	);
}
