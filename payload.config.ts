import path from "node:path";
import { fileURLToPath } from "node:url";
import { postgresAdapter } from "@payloadcms/db-postgres";
import { vercelBlobStorage } from "@payloadcms/storage-vercel-blob";
import { buildConfig } from "payload";
import { Episodes } from "./collections/Episodes";
import { Media } from "./collections/Media";
import { Users } from "./collections/Users";
import { Videos } from "./collections/Videos";

const dirname = path.dirname(fileURLToPath(import.meta.url));

export default buildConfig({
	admin: {
		user: Users.slug,
		importMap: { baseDir: dirname },
	},
	collections: [Videos, Episodes, Media, Users],
	secret: process.env.PAYLOAD_SECRET || "",
	typescript: { outputFile: path.resolve(dirname, "payload-types.ts") },
	db: postgresAdapter({
		pool: { connectionString: process.env.DATABASE_URL },
		migrationDir: path.resolve(dirname, "migrations"),
	}),
	plugins: [
		vercelBlobStorage({
			token: process.env.BLOB_READ_WRITE_TOKEN,
			// Same database schema with or without the token.
			alwaysInsertFields: true,
			// Upload from the browser: Vercel caps server uploads at 4.5 MB.
			clientUploads: true,
			collections: {
				// Public files: link straight to Blob instead of through Payload.
				media: { disablePayloadAccessControl: true },
			},
		}),
	],
});
