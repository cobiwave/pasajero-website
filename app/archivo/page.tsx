import type { Metadata } from "next";
import { ImageArchive } from "@/app/_components/ImageArchive";
import { getArchiveImages } from "@/app/_lib/archive-images";

export const metadata: Metadata = {
	title: "Archivo — PASAJERO STUDIO",
	description: "Archivo fotográfico de PASAJERO.",
};

/*
  The photos live in the "archivo" folder of Cloudinary: upload them there in
  the Media Library and they appear here once the cache renews (a day) or on
  the next deploy.
*/
export default async function ArchivoPage() {
	const images = await getArchiveImages();

	return (
		<main>
			<h1 className="visually-hidden">Archivo</h1>
			<ImageArchive label="Fotos" images={images} />
		</main>
	);
}
