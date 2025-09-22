<script lang="ts">
	interface PreviewData {
		title: string;
		description: string;
		image: string;
		error?: string;
	}

	type MetaData = {
		previewData: PreviewData | null;
		url: string;
		loading: boolean;
		error: string;
	};

	const metaData = $state<MetaData>({
		previewData: null,
		url: '',
		loading: false,
		error: ''
	});

	async function handleSubmit(event: Event) {
		event.preventDefault();
		metaData.loading = true;
		metaData.error = '';

		// Add a loading delay
		await new Promise((resolve) => setTimeout(resolve, 200)); // 500ms delay

		try {
			const res = await fetch('/api/preview', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ url: metaData.url })
			});
			metaData.previewData = await res.json();
			if (metaData.previewData?.error) {
				metaData.error = metaData.previewData.error;
				metaData.previewData = null;
			}
		} catch (e) {
			metaData.error = 'Something went wrong';
		}

		metaData.loading = false;
	}

	$effect(() => {
		if (metaData.previewData) {
			console.log('Preview data set once:', $state.snapshot(metaData));
		}
	});
</script>

<div
	class="
  flex h-fit w-full
  max-w-290 flex-col
  rounded-4xl border
  border-slate-200/10 bg-gray-500/30
  px-5 py-10 backdrop-blur-lg
  sm:px-20 sm:py-10
  lg:px-20 lg:py-20
  xl:px-40
  "
>
	<form onsubmit={handleSubmit} class="mb-5 flex gap-2 sm:gap-5">
		<input
			type="text"
			bind:value={metaData.url}
			placeholder="Paste a URL..."
			class="input flex-1 rounded-3xl bg-white px-8 py-2"
		/>
		<button
			type="submit"
			class="btn rounded-3xl bg-[#347160] px-4 py-2 text-lg font-medium text-white sm:px-8"
			>Go</button
		>
	</form>
	<div
		class="
		max-h-170 min-h-140 w-full
		rounded-3xl
		bg-[#151416]/60 p-5 text-white
		"
	>
		{#if metaData.loading}
			<div class="flex h-full items-center justify-center text-3xl"><p>Loading...</p></div>
		{:else if metaData.error}
			<div class="flex h-full items-center justify-center text-3xl text-red-600"><p>{metaData.error}</p></div>
		{:else if metaData.previewData}
			<div
				class="flex h-full w-full flex-col-reverse items-center justify-between gap-10 lg:flex-row"
			>
				<div
					class="flex w-full flex-col gap-5 text-xl font-medium text-white lg:h-full lg:w-60 lg:justify-between"
				>
					<h2>{metaData.previewData.title}</h2>
					<p class="text-lg font-normal">{metaData.previewData.description}</p>
					<a
						href={metaData.url}
						target="_blank"
						class="w-fit rounded-4xl bg-[#4D2F5D] px-12 py-2 text-white">Visit</a
					>
				</div>
				<div class="h-full max-h-130 w-full overflow-hidden rounded-2xl lg:max-w-130">
					<img
						src={metaData.previewData.image}
						alt="sample"
						class="h-full w-full object-cover object-center"
					/>
				</div>
			</div>
		{/if}
		<!-- <div class="flex items-center justify-center">
			{#if metaData.loading}
				<p>Loading...</p>
			{:else if metaData.error}
				<p class="text-red-500">{metaData.error}</p>
			{:else if metaData.previewData}
				<div class="flex flex-wrap-reverse justify-between gap-5">
					<div class="">
						<h2>{metaData.previewData.title}</h2>
						<p>{metaData.previewData.description}</p>
						<a href={metaData.url} target="_blank" class="text-blue-500 underline">Visit</a>
					</div>
					<div class="flex-1 border border-black">
						<img src={metaData.previewData.image} alt="Preview" class="object-cover" />
					</div>
				</div>
			{/if}
		</div> -->
	</div>
</div>
