import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import type { ArchiveImage } from "@/app/_components/ImageArchive";

/** Cloudinary folder that holds the archive photos. */
const FOLDER = "archivo";

/** Cache tag of the archive list, for `revalidateTag` once photos change. */
export const ARCHIVE_TAG = "archivo";

type CloudinaryResource = {
	public_id: string;
	secure_url: string;
	width: number;
	height: number;
	context?: { custom?: { alt?: string } };
};

type SearchResponse = {
	resources: CloudinaryResource[];
	next_cursor?: string;
};

function env(name: string): string {
	const value = process.env[name];
	if (!value) throw new Error(`Missing ${name} in the environment.`);
	return value;
}

/** Every image in FOLDER, following the Search API's pagination. */
async function searchFolder(): Promise<CloudinaryResource[]> {
	const cloud = env("CLOUDINARY_CLOUD_NAME");
	const auth = btoa(
		`${env("CLOUDINARY_API_KEY")}:${env("CLOUDINARY_API_SECRET")}`,
	);
	const resources: CloudinaryResource[] = [];
	let cursor: string | undefined;

	do {
		const response = await fetch(
			`https://api.cloudinary.com/v1_1/${cloud}/resources/search`,
			{
				method: "POST",
				headers: {
					Authorization: `Basic ${auth}`,
					"Content-Type": "application/json",
				},
				body: JSON.stringify({
					// Legacy "fixed" folder mode: the folder is part of public_id.
					expression: `resource_type:image AND folder="${FOLDER}"`,
					with_field: ["context"],
					max_results: 500,
					next_cursor: cursor,
				}),
			},
		);
		if (!response.ok) {
			throw new Error(
				`Cloudinary search failed: ${response.status} ${await response.text()}`,
			);
		}
		const page: SearchResponse = await response.json();
		resources.push(...page.resources);
		cursor = page.next_cursor;
	} while (cursor);

	return resources;
}

/**
 * Stable pseudo-random rank (FNV-1a hash of the id): the order looks
 * shuffled but never changes, and a new photo lands at a random spot
 * without moving the others relative to each other.
 */
function rank(id: string): number {
	let hash = 0x811c9dc5;
	for (let i = 0; i < id.length; i++) {
		hash ^= id.charCodeAt(i);
		hash = Math.imul(hash, 0x01000193);
	}
	return hash >>> 0;
}

/** A tiny copy of the photo as a data URL, for next/image's blur placeholder. */
async function blurDataURL(src: string): Promise<string> {
	const response = await fetch(
		src.replace(/\/(v\d+\/)/, "/c_limit,w_16,q_auto,f_jpg/$1"),
	);
	if (!response.ok) throw new Error(`Blur placeholder failed: ${src}`);
	const bytes = Buffer.from(await response.arrayBuffer());
	return `data:image/jpeg;base64,${bytes.toString("base64")}`;
}

/**
 * The archive photos from Cloudinary, cached for a day (or until
 * ARCHIVE_TAG is revalidated). Landscape photos are rotated 90° so the
 * grid shows every photo upright in its 2:3 crop. The alt comes from the
 * photo's "alt" contextual metadata in Cloudinary.
 */
export async function getArchiveImages(): Promise<ArchiveImage[]> {
	"use cache";
	cacheLife("days");
	cacheTag(ARCHIVE_TAG);

	const resources = (await searchFolder()).sort(
		(a, b) => rank(a.public_id) - rank(b.public_id),
	);

	return Promise.all(
		resources.map(async (resource, index) => {
			const landscape = resource.width > resource.height;
			const src = landscape
				? resource.secure_url.replace("/upload/", "/upload/a_90/")
				: resource.secure_url;
			return {
				src,
				alt:
					resource.context?.custom?.alt ?? `Foto de archivo ${index + 1}`,
				width: landscape ? resource.height : resource.width,
				height: landscape ? resource.width : resource.height,
				blurDataURL: await blurDataURL(src),
				landscape,
			};
		}),
	);
}
