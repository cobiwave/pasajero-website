import type { Metadata } from "next";
import type { ShowcaseProps } from "@/app/_components/Showcase";
import { Works } from "@/app/_components/Works";
import { getEpisodes } from "@/app/_lib/episodes";

export const metadata: Metadata = {
	title: "Entrevistas — PASAJERO STUDIO",
	description: "PASAJERO, la serie de entrevistas de PASAJERO STUDIO.",
};

export default async function EntrevistasPage() {
	const episodes = await getEpisodes();

	/* Alternates the video side, like the showcases on /estudio, counting from
	   the top of the page. */
	const showcases = episodes.map(
		({ number, guest, description, youtubeId, src, poster }, index) => ({
			heading: guest,
			eyebrow: `Ep. ${number}`,
			description,
			videos: [
				{
					youtubeId,
					// The YouTube title, as the link's accessible name.
					title: `${guest} | PASAJERO | Ep. ${number}`,
					src,
					poster,
				},
			],
			inverted: index % 2 === 1,
		}),
	) satisfies ShowcaseProps[];

	return (
		<main>
			<Works heading="Entrevistas" headingLevel="h1" showcases={showcases} />
		</main>
	);
}
