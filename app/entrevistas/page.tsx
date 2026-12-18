import type { Metadata } from "next";
import type { ShowcaseProps } from "@/app/_components/Showcase";
import { Works } from "@/app/_components/Works";

export const metadata: Metadata = {
	title: "Entrevistas — PASAJERO STUDIO",
	description: "PASAJERO, la serie de entrevistas de PASAJERO STUDIO.",
};

type Episode = {
	number: number;
	guest: string;
	description: string;
	youtubeId: string;
};

/*
  One entry per episode; add new ones at the end. The page sorts them by
  `number`, newest first, so the array order doesn't matter. The preview of episode N lives in
  /public/videos/entrevistas/ep-N/ (PREVIEW_VIDEO.mp4 + PREVIEW_IMG.webp).
  TODO: replace the placeholder guests, descriptions and YouTube IDs.
*/
const episodes: Episode[] = [
	{
		number: 1,
		guest: "Fabro Larralde",
		description:
			"En este primer episodio de entrevistas de PASAJERO, nos acompaña un referente de la fotografía de skate en Argentina, Fabro Larralde, para charlar sobre skate, motivaciones, fotografía y la filosofía detrás de crear y mantener la llama encendida.",
		youtubeId: "mwbiah22DdY",
	},
	{
		number: 2,
		guest: "Luq Brunac",
		description:
			"En este segundo episodio de entrevistas de PASAJERO, nos acompaña un referente del fanzine argentino para charlar sobre skate, fanzines, autogestión y la cultura que se construye desde abajo. Una conversación sobre crear, sostener proyectos independientes y mantener viva la escena.",
		youtubeId: "078lYgoSPqo",
	},
	{
		number: 3,
		guest: "Veraicon",
		description:
			"PASAJERO vuelve con un nuevo episodio junto a Verónica D’Alessandro, fotógrafa y patinadora que se convirtió en una voz clave dentro de la escena quad en Argentina. Entre imágenes, experiencias y recorridos, hablamos sobre lo que significa encontrar inspiración en la calle y sostener una forma de hacer que nace desde la pasión.",
		youtubeId: "cx_mchB3C-4",
	},
	{
		number: 4,
		guest: "Mosca",
		description:
			"PASAJERO vuelve con un nuevo episodio junto a Marcelo “Mosca” Bejanele — leyenda del skate argentino y diseñador de skateparks. Entre historias crudas, anécdotas y su mirada sobre el skate, Mosca tira su filosofía sin filtro.",
		youtubeId: "NPWKVzA0qFU",
	},
	{
		number: 5,
		guest: "Nacho “222”",
		description:
			"PASAJERO vuelve con su episodio 5 junto a Nacho “222” — creador de tablas, artista, pintor, skater y surfista. Un viaje entre madera, arte y calle, con un mensaje que va mucho más allá del skate.",
		youtubeId: "rW9gm1-gBNs",
	},
	{
		number: 6,
		guest: "Carlos “Wake” Carrera",
		description:
			"PASAJERO vuelve con el episodio 6 junto a Carlos “Wake” Carrera — artista, tatuador, DJ, skater y boxeador.",
		youtubeId: "WINyN1Ax7no",
	},
];

/* Newest episode first. Alternates the video side, like the showcases on
   /estudio, counting from the top of the page. */
const showcases: ShowcaseProps[] = [...episodes]
	.sort((a, b) => b.number - a.number)
	.map(({ number, guest, description, youtubeId }, index) => ({
		heading: guest,
		eyebrow: `Ep. ${number}`,
		description,
		videos: [
			{
				youtubeId,
				// The YouTube title, as the link's accessible name.
				title: `${guest} | PASAJERO | Ep. ${number}`,
				src: `/videos/entrevistas/ep-${number}/PREVIEW_VIDEO.mp4`,
				poster: `/videos/entrevistas/ep-${number}/PREVIEW_IMG.webp`,
			},
		],
		inverted: index % 2 === 1,
	}));

export default function EntrevistasPage() {
	return (
		<main>
			<Works heading="Entrevistas" headingLevel="h1" showcases={showcases} />
		</main>
	);
}
