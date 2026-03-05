<script lang="ts">
	import { PUBLIC_APIURL } from "$env/static/public";
	import Image from "$lib/components/Image.svelte";

	export let data: {
		documents: {
			image: string;
			pdf: string;
		}[];
	};
</script>

{#each data.documents as document}
  <a class="img" href="{PUBLIC_APIURL}/assets/{document.pdf}/cv-pya-gilles.pdf" target="_blank">
    <Image src="{PUBLIC_APIURL}/assets/{document.image}" alt="cv" />
  </a>
{/each}

<style>
	.img {
		margin-top: 1rem;
	}
</style>
