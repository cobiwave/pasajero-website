import "server-only";
import config from "@payload-config";
import { cacheLife, cacheTag } from "next/cache";
import { getPayload } from "payload";
import type { VideoPreview } from "@/app/_components/VideoGrid";
import { VIDEOS_TAG } from "@/collections/revalidate";
import { urlOf } from "./media-url";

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
