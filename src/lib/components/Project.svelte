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

<div class="justify-center border-2 px-4 py-3 flex flex-col gap-3 rounded-2xl hover:rounded-3xl transition-[border-radius] duration-300 ease-in max-w-full lg:max-w-sm overflow-hidden">
    <div class="flex flex-col gap-1 min-w-0">
        <h2 class="google-sans-flex-bold-extra text-3xl break-words">{name}</h2>
        <div class="flex flex-col gap-0.5 min-w-0">
            <p class="text-xl google-sans-flex-bold break-words">{description}</p>
            <p class="text-sm google-sans-flex-regular break-words">{languages}</p>
        </div>
    </div>
    <div class="flex flex-row flex-wrap w-full justify-center gap-2 min-w-0">
        {#each urls as url (url.name)}
            <a class="flex justify-center items-center transition-[border-radius,padding] duration-300 ease-out bg-white text-black flex-1 basis-32 max-w-full google-sans-flex-bold text-center py-2 px-3 text-xl sm:text-2xl rounded-lg hover:rounded-3xl hover:px-5 break-words" href={url.href} >
                {url.name}
            </a>
        {/each}
    </div>
</div>
