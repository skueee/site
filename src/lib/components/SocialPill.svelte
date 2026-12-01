<script>
	let { text = '', link = '' } = $props();
</script>

<a
	class="transition-[border-radius, font-size, padding-inline, padding-block] flex items-center justify-center rounded-4xl bg-white px-6 py-3 text-2xl text-black duration-300 ease-out hover:rounded-xl hover:px-8 hover:py-4 hover:text-3xl"
	href={link}
	rel="noopener noreferrer me"
	target="_blank"
>
	<p class="google-sans-flex-wide">{text}</p>
</a>
