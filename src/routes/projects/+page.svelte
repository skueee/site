<script>
    import SEO from "#lib/components/SEO.svelte";
    import { projects } from "#lib/assets/data/projects.ts";
    import Project from "#lib/components/Project.svelte";
</script>

<SEO title="skue's website" url="https://skue.dev/projects/" />

<div class="flex flex-col items-center justify-center gap-10">
    <div class="flex flex-col items-center justify-center gap-5">
        <h1 class="google-sans-flex-special-title text-7xl">Projects</h1>
		<p class="google-sans-flex-bold text-2xl">Some of my projects!</p>
    </div>
    <div class="flex w-full flex-wrap gap-5 justify-center">
        {#each projects as project (project.name)}
            <Project name={project.name} description={project.description} languages={project.languages} urls={project.urls} />
        {/each}
    </div>
</div>
