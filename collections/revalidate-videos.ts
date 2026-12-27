import { revalidateTag } from "next/cache";
import type { PayloadRequest } from "payload";

/** Cache tag of the home videos (see app/_lib/videos.ts). */
export const VIDEOS_TAG = "videos";

/**
 * Marks the home grid as stale after an edit in the admin. Scripts run outside
 * Next, where revalidateTag throws; they pass `context.skipRevalidate`.
 */
export function revalidateVideos({ req }: { req: PayloadRequest }) {
	if (!req.context.skipRevalidate) revalidateTag(VIDEOS_TAG, "max");
}
