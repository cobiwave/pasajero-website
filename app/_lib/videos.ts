import "server-only";
import config from "@payload-config";
import { cacheLife, cacheTag } from "next/cache";
import { getPayload } from "payload";
import type { VideoPreview } from "@/app/_components/VideoGrid";
import { VIDEOS_TAG } from "@/collections/revalidate-videos";
import type { Media } from "@/payload-types";

/** With `depth: 1` uploads come populated; an id means the file is gone. */
function urlOf(file: number | Media | null | undefined): string | undefined {
	return (typeof file === "object" && file?.url) || undefined;
}

/**
 * The home videos from Payload, in the order set in the admin. Cached for a
 * day, or until an edit in the admin revalidates VIDEOS_TAG.
 */
export async function getVideos(): Promise<VideoPreview[]> {
	"use cache";
	cacheLife("days");
	cacheTag(VIDEOS_TAG);

	const payload = await getPayload({ config });
	const { docs } = await payload.find({
		collection: "videos",
		sort: "_order",
		depth: 1,
		pagination: false,
	});

	return docs.flatMap((video) => {
		const src = urlOf(video.preview);
		if (!src) return [];
		return {
			title: video.title,
			youtubeId: video.youtubeId,
			captionSize: video.captionSize,
			src,
			poster: urlOf(video.poster),
		};
	});
}
