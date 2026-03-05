import getDirectusInstance from "$lib/directus";
import { readItems } from "@directus/sdk";

export async function load({ fetch }) {
	const directus = getDirectusInstance(fetch);

	try {
		const mentions = await directus.request(
			readItems("mentions")
		);

		return {
			mentions
		};
	} catch (e) {
		console.error(e);
	}
}
