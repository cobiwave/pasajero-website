import { createHash, timingSafeEqual } from "node:crypto";
import { revalidateTag } from "next/cache";
import { ARCHIVE_TAG } from "@/app/_lib/archive-images";

/** Cloudinary recommends rejecting notifications older than 2 hours. */
const MAX_AGE_SECONDS = 2 * 60 * 60;

/**
 * Cloudinary's signature: a hex SHA-1 or SHA-256 (per account setting) of
 * the raw body + the X-Cld-Timestamp header + the API secret.
 */
function isSigned(body: string, timestamp: string, signature: string) {
	const secret = process.env.CLOUDINARY_API_SECRET;
	if (!secret) return false;
	const given = Buffer.from(signature.toLowerCase());
	return (["sha1", "sha256"] as const).some((algorithm) => {
		const expected = Buffer.from(
			createHash(algorithm)
				.update(body + timestamp + secret)
				.digest("hex"),
		);
		return (
			expected.length === given.length && timingSafeEqual(expected, given)
		);
	});
}

/**
 * Webhook for Cloudinary notifications (uploads, deletes, renames, metadata
 * changes): any signed notification marks the archive list as stale, so
 * /archivo picks up the change on its next visits instead of within a day.
 */
export async function POST(request: Request) {
	const body = await request.text();
	const timestamp = request.headers.get("x-cld-timestamp") ?? "";
	const signature = request.headers.get("x-cld-signature") ?? "";
	const age = Date.now() / 1000 - Number(timestamp);

	if (
		!timestamp ||
		!signature ||
		!(age >= -60 && age <= MAX_AGE_SECONDS) ||
		!isSigned(body, timestamp, signature)
	) {
		return Response.json({ revalidated: false }, { status: 401 });
	}

	revalidateTag(ARCHIVE_TAG, "max");
	return Response.json({ revalidated: true });
}
