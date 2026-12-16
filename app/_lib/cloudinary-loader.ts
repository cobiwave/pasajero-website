import type { ImageLoader } from "next/image";

/**
 * next/image loader for Cloudinary delivery URLs. `src` is a URL such as
 * https://res.cloudinary.com/<cloud>/image/upload/[<transformations>/]v<version>/<id>.<ext>;
 * the size, quality and format for each srcset entry are chained just before
 * the version, after any transformation already in `src` (like a rotation).
 * Cloudinary resizes the image, so Next's own optimizer is not used.
 */
export const cloudinaryLoader: ImageLoader = ({ src, width, quality }) =>
	src.replace(
		/\/(v\d+\/)/,
		`/c_limit,w_${width},q_${quality ?? "auto"},f_auto/$1`,
	);
