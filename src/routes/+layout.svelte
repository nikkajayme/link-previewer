<script lang="ts">
	import '../app.css';
	import favicon from '$lib/assets/favicon.svg';

	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<div
	class="
	flex
	w-full h-screen min-h-fit
	flex-col items-center
	bg-[#290D38]
	px-5 pt-5 pb-40
	sm:px-20 sm:pt-16 sm:pb-50
	lg:px-40 lg:pt-20 lg:pb-60
	"
>
	<nav class="w-full max-w-290 pb-10 text-white"><p>Link Previewer</p></nav>
	{@render children?.()}
</div>
