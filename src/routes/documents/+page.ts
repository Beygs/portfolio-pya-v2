import getDirectusInstance from "$lib/directus";
import { readItems } from "@directus/sdk";

export async function load({ fetch }) {
	const directus = getDirectusInstance(fetch);

	try {
		const documents = await directus.request(
			readItems("documents")
		);

		return {
			documents
		};
	} catch (e) {
		console.error(e);
	}
}
