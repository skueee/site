<script>
	let { text = '', link = '' } = $props();
</script>

<a
	class="flex items-center justify-center rounded-4xl bg-white px-6 py-3 text-black transition-[border-radius, font-size, padding-inline, padding-block] duration-300 ease-out hover:rounded-xl text-2xl hover:text-3xl hover:px-8 hover:py-4"
	href={link}
	rel="noopener noreferrer me"
	target="_blank"
>
	<p class="google-sans-flex-wide">{text}</p>
</a>
