import type { Metadata } from "next";
import {
	ImageArchive,
	type ArchiveImage,
} from "@/app/_components/ImageArchive";

export const metadata: Metadata = {
	title: "Archivo — PASAJERO STUDIO",
	description: "Archivo fotográfico de PASAJERO.",
};

/*
  Placeholder content: 12 stock photos (picsum.photos) until the real archive
  exists. Drop each photo in /public/archivo and list it here with its real
  size; the grid crops every photo to 2:3.
*/
const placeholder = (n: number): ArchiveImage => ({
	src: `/archivo/${String(n).padStart(2, "0")}.jpg`,
	alt: `Foto de archivo ${n}`,
	width: 1000,
	height: 1500,
});

const images: ArchiveImage[] = Array.from({ length: 12 }, (_, i) =>
	placeholder(i + 1),
);

export default function ArchivoPage() {
	return (
		<main>
			<h1 className="visually-hidden">Archivo</h1>
			<ImageArchive label="Fotos" images={images} />
		</main>
	);
}
