import { VideoGrid } from "@/app/_components/VideoGrid";
import { getVideos } from "@/app/_lib/videos";

export default async function Home() {
	return (
		<main>
			<h1 className="visually-hidden">PASAJERO STUDIO</h1>
			<VideoGrid label="Videos" videos={await getVideos()} />
		</main>
	);
}
