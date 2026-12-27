import type { CollectionConfig } from "payload";

export const Users: CollectionConfig = {
	slug: "users",
	labels: { singular: "Usuario", plural: "Usuarios" },
	admin: { useAsTitle: "email" },
	auth: true,
	// Email and password are added by `auth`.
	fields: [],
};
