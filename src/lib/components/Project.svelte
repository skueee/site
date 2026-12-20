<script lang="ts">
	import { resolve } from '$app/paths';

	interface Props {
		name?: string;
		description?: string;
		languages?: string;
		urls?: { name: string; href: string }[];
	}

	let { name = '', description = '', languages = '', urls = [] }: Props = $props();
</script>

<div
	class="flex max-w-full flex-col justify-center gap-3 overflow-hidden rounded-2xl border-2 px-4 py-3 transition-[border-radius] duration-300 ease-in hover:rounded-3xl lg:max-w-sm"
>
	<div class="flex min-w-0 flex-col gap-1">
		<h2 class="google-sans-flex-bold-extra text-3xl break-words">{name}</h2>
		<div class="flex min-w-0 flex-col gap-0.5">
			<p class="google-sans-flex-bold text-xl break-words">{description}</p>
			<p class="google-sans-flex-regular text-sm break-words">{languages}</p>
		</div>
	</div>
	<div class="flex w-full min-w-0 flex-row flex-wrap justify-center gap-2">
		{#each urls as url (url.name)}
			<a
				class="google-sans-flex-bold flex max-w-full flex-1 basis-32 items-center justify-center rounded-lg bg-white px-3 py-2 text-center text-xl break-words text-black transition-[border-radius,padding] duration-300 ease-out hover:rounded-3xl hover:px-5 sm:text-2xl"
				href={resolve(url.href)}
			>
				{url.name}
			</a>
		{/each}
	</div>
</div>
