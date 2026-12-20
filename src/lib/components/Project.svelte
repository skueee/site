<script lang="ts">
  interface Props {
	name?: string;
	description?: string;
	languages?: string;
	urls?: { name: string; href: string }[];
  }

  let {
	name = '',
	description = '',
	languages = '',
	urls = []
  }: Props = $props();
</script>

<div class="border-2 px-4 py-3 flex flex-col gap-3 rounded-2xl hover:rounded-3xl transition-all duration-300 ease-in">
    <div class="flex flex-col gap-1">
        <h2 class="google-sans-flex-bold-extra text-3xl">{name}</h2>
        <div class="flex flex-col gap-0.5">
            <p class="text-xl google-sans-flex-bold">{description}</p>
            <p class="text-sm google-sans-flex-regular">{languages}</p>
        </div>
    </div>
    <div class="flex flex-row w-full justify-center gap-2">
        {#each urls as url (url.name)}
            <a class="flex justify-center items-center transition-all duration-350 ease-out bg-white text-black min-w-max w-full google-sans-flex-bold text-center py-2 px-3 text-2xl rounded-lg hover:rounded-4xl hover:px-7 hover:text-3xl" href={url.href} >
                {url.name}
            </a>
        {/each}
    </div>
</div>
