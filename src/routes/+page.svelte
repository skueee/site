<script>
	import SocialPill from '#lib/components/SocialPill.svelte';
	import RepoListing from '#lib/components/RepoListing.svelte';
	import EightyEightXThirdyOne from '#lib/components/EightyEightXThirdyOne.svelte';

	const buttons = import.meta.glob(
		'/src/lib/assets/images/EightyEightXThirdyOne/*.{png,gif,jpg,jpeg,webp}',
		{ eager: true, query: '?url', import: 'default' }
	);

	let { data } = $props();
</script>

<div class="flex w-full min-w-0 flex-col items-center justify-center gap-5 sm:px-10">
	<div class="flex w-full min-w-0 flex-col items-center justify-center gap-5">
		<div class="flex flex-col items-center justify-center gap-0.5">
			<div class="flex flex-col items-center justify-center">
				<p class="google-sans-flex-regular -mb-4 text-3xl">Hi, I'm</p>
				<h1 class="google-sans-flex-special-title text-8xl md:text-9xl">skue</h1>
			</div>
			<p class="google-sans-flex-regular mb-3.5">software engineer (for fun)</p>
			<div class="flex flex-row gap-5">
				<SocialPill text="Blog" link="https://skue.dev/blog/" />
				<SocialPill text="Github" link="https://github.com/skueee/" />
				<SocialPill text="Email" link="mailto:me@skue.dev" />
			</div>
		</div>
		<p
			class="google-sans-flex-bold-round w-full min-w-0 text-start text-lg break-words whitespace-normal md:text-xl"
		>
			Heya, I'm skue (my real name is Robin, with a French pronounciation pls), a Belgian teen that
			codes for fun! I really like to solve random problems that I don't even have, and to
			experiment with things.
		</p>
		<p class="google-sans-flex-bold-round w-full min-w-0 text-start text-lg md:text-xl">
			I also sometimes try 3d modeling, music making and all that kind of stuff in my free time, but
			I'm not great at it. I just like to learn :)
		</p>
	</div>
	<div class="flex w-full flex-col items-center justify-center gap-5 sm:px-10">
		<h1 class="google-sans-flex-title w-full text-3xl sm:text-4xl">
			What I'm currently active on:
		</h1>
		<div class="flex w-full flex-col gap-3 px-5">
			{#if data.repos.length === 0}
				<p>Loading projects or unable to fetch...</p>
			{:else}
				{#each data.repos as repo (repo.name)}
					<RepoListing name={repo.name} description={repo.description} url={repo.url} />
				{/each}
			{/if}
		</div>
		<a
			rel="noopener noreferer"
			target="_blank"
			href="https://github.com/skueee?tab=repositories"
			class="google-sans-flex-wide text-xl">See all →</a
		>
	</div>
	<div class="flex w-full flex-col items-center justify-center gap-5 sm:px-10">
		<h1 class="google-sans-flex-title w-full text-4xl">All my socials:</h1>
		<div class="flex w-full flex-wrap items-center justify-center gap-4">
			<SocialPill text="Github" link="https://github.com/skueee" />
			<SocialPill text="Gitlab" link="https://gitlab.com/skueee" />
			<SocialPill text="Email" link="mailto:me@skue.dev" />
			<SocialPill text="Twitter" link="https://x.com/skueee_" />
			<SocialPill text="Linkedin" link="https://www.linkedin.com/in/robin-brams-89707a443" />
			<SocialPill text="Bluesky" link="https://bsky.app/profile/skioue.bsky.social" />
		</div>
	</div>
	<div class="flex w-full flex-col items-center justify-center gap-5 sm:px-10">
		<h1 class="google-sans-flex-title w-full text-4xl">Some 88x31!</h1>
		<div class="flex w-full flex-wrap items-center justify-center gap-x-3 gap-y-3">
			<EightyEightXThirdyOne
				img={buttons['/src/lib/assets/images/EightyEightXThirdyOne/github.gif']}
				link="https://github.com/skueee/"
			/>
			<EightyEightXThirdyOne
				img={buttons['/src/lib/assets/images/EightyEightXThirdyOne/teto.gif']}
				link="https://kasaneteto.jp/"
			/>
			<EightyEightXThirdyOne
				img={buttons['/src/lib/assets/images/EightyEightXThirdyOne/graphicdesign.gif']}
			/>
			<EightyEightXThirdyOne
				img={buttons['/src/lib/assets/images/EightyEightXThirdyOne/anythingbutwindows.gif']}
				link="https://distrochooser.de/#"
			/>
			<EightyEightXThirdyOne
				img={buttons['/src/lib/assets/images/EightyEightXThirdyOne/hackclub.png']}
				link="https://hackclub.com/"
			/>
			<EightyEightXThirdyOne
				img={buttons['/src/lib/assets/images/EightyEightXThirdyOne/besteyes.gif']}
			/>
			<EightyEightXThirdyOne
				img={buttons['/src/lib/assets/images/EightyEightXThirdyOne/firefox.gif']}
				link="https://www.firefox.com/"
			/>
			<EightyEightXThirdyOne
				img={buttons['/src/lib/assets/images/EightyEightXThirdyOne/linux.gif']}
				link="https://github.com/torvalds/linux"
			/>
			<EightyEightXThirdyOne
				img={buttons['/src/lib/assets/images/EightyEightXThirdyOne/miku.gif']}
			/>
			<EightyEightXThirdyOne
				img={buttons['/src/lib/assets/images/EightyEightXThirdyOne/aseprite.png']}
				link="https://aseprite.org/"
			/>
			<EightyEightXThirdyOne
				img={buttons['/src/lib/assets/images/EightyEightXThirdyOne/svelte.png']}
				link="https://svelte.dev/"
			/>
			<EightyEightXThirdyOne
				img={buttons['/src/lib/assets/images/EightyEightXThirdyOne/ltt.gif']}
				link="https://www.youtube.com/user/LinusTechTips"
			/>
			<EightyEightXThirdyOne
				img={buttons['/src/lib/assets/images/EightyEightXThirdyOne/celeste.png']}
				link="https://www.celestegame.com/"
			/>
			<EightyEightXThirdyOne
				img={buttons['/src/lib/assets/images/EightyEightXThirdyOne/gabe.png']}
				link="https://store.steampowered.com/"
			/>
			<EightyEightXThirdyOne
				img={buttons['/src/lib/assets/images/EightyEightXThirdyOne/nothing.png']}
				link="https://nothing.tech/"
			/>
			<EightyEightXThirdyOne
				img={buttons['/src/lib/assets/images/EightyEightXThirdyOne/osage.png']}
				link="https://www.youtube.com/watch?v=DeKLpgzh-qQ"
			/>
			<EightyEightXThirdyOne
				img={buttons['/src/lib/assets/images/EightyEightXThirdyOne/zed.png']}
				link="https://zed.dev"
			/>
		</div>
	</div>
</div>
