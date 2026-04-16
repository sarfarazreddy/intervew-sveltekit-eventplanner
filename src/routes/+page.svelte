<script lang="ts">
	import type { PageData } from './$types';
	//import { goto } from '$app/navigation';

	import ManageEventPanel from '$lib/components/ManageEventPanel/component.svelte';


	export let data: PageData;

	let openPanel = false;
	let selectedEvent: any = null;
	let deletingId: number | null = null;
</script>

<div class="min-h-screen bg-gray-50 p-8">
	<div class="max-w-6xl mx-auto">
		<div class="flex items-center justify-between mb-4">
			<div class="flex items-center gap-3">
				<h1 class="text-xl font-semibold text-gray-900">Events Planner System</h1>
			</div>

			<fluent-button
				appearance="accent"
				on:click={() => {
					selectedEvent = null;
					openPanel = true;
				}}
			>
				New Event
			</fluent-button>
		</div>

		<div class="rounded-xl border border-gray-200 shadow-sm overflow-hidden bg-white">
			<fluent-data-grid
				class="w-full max-h-[500px] overflow-auto"
				style="grid-template-columns: 80px 1.5fr 2fr 160px 140px;"
			>
				<fluent-data-grid-row
					role="row"
					row-type="header"
					class="bg-gray-100 text-gray-700 font-semibold sticky top-0 z-10 border-b"
				>
					<fluent-data-grid-cell grid-column="1" class="px-4 py-2 max-w-[100px]">
						<span class="font-bold">Id</span>
					</fluent-data-grid-cell>
					<fluent-data-grid-cell grid-column="2" class="px-4 py-2">
						<span class="font-bold">Title</span>
					</fluent-data-grid-cell>
					<fluent-data-grid-cell grid-column="3" class="px-4 py-2">
						<span class="font-bold">Description</span>
					</fluent-data-grid-cell>
					<fluent-data-grid-cell grid-column="4" class="px-4 py-2">
						<span class="font-bold">Date</span>
					</fluent-data-grid-cell>
					<fluent-data-grid-cell grid-column="5" class="px-4 py-2">
						<span class="font-bold">Actions</span>
					</fluent-data-grid-cell>
				</fluent-data-grid-row>

				{#await data.streamed.events}
	{#each Array(5) as _}
		<fluent-data-grid-row role="row" class="border-t">
			
			<fluent-data-grid-cell grid-column="1" class="px-4 py-2">
				<div class="h-3 w-10 bg-gray-200 rounded animate-pulse"></div>
			</fluent-data-grid-cell>

			<fluent-data-grid-cell grid-column="2" class="px-4 py-2">
				<div class="h-4 w-32 bg-gray-200 rounded animate-pulse"></div>
			</fluent-data-grid-cell>

			<fluent-data-grid-cell grid-column="3" class="px-4 py-2">
				<div class="h-4 w-full bg-gray-200 rounded animate-pulse"></div>
			</fluent-data-grid-cell>

			<fluent-data-grid-cell grid-column="4" class="px-4 py-2">
				<div class="h-3 w-24 bg-gray-200 rounded animate-pulse"></div>
			</fluent-data-grid-cell>

			<fluent-data-grid-cell grid-column="5" class="px-4 py-2">
				<div class="h-6 w-20 bg-gray-200 rounded animate-pulse"></div>
			</fluent-data-grid-cell>

		</fluent-data-grid-row>
	{/each}
{:then events}
	{#each events as event}
		<fluent-data-grid-row
			role="row"
			class="border-t hover:bg-gray-50 transition cursor-pointer"
		>
			<fluent-data-grid-cell grid-column="1" class="px-4 py-2">
				<span class="text-xs text-gray-400 font-mono">
					{event.id}
				</span>
			</fluent-data-grid-cell>

			<fluent-data-grid-cell grid-column="2" class="px-4 py-2">
				<span class="block truncate font-medium text-blue-600">
					{event.title}
				</span>
			</fluent-data-grid-cell>

			<fluent-data-grid-cell grid-column="3" class="px-4 py-2">
				<span class="block truncate text-gray-600 text-sm">
					{event.description}
				</span>
			</fluent-data-grid-cell>

			<fluent-data-grid-cell grid-column="4" class="px-4 py-2">
				<span class="text-sm text-gray-600">
					{new Date(event.date).toLocaleDateString('en-US', {
						month: '2-digit',
						day: '2-digit',
						year: 'numeric'
					})}
				</span>

				<span class="text-xs text-gray-400 block">
					{new Date(event.date)
						.toLocaleTimeString('en-GB', {
							hour: '2-digit',
							minute: '2-digit',
							hour12: true
						})
						.toUpperCase()}
				</span>
			</fluent-data-grid-cell>

			<fluent-data-grid-cell grid-column="5" class="px-4 py-2" on:click|stopPropagation>
				<div class="flex items-center gap-2">
					<fluent-button
						appearance="accent"
						size="small"
						on:click={() => {
							selectedEvent = event;
							openPanel = true;
						}}
					>
						Manage
					</fluent-button>
				</div>
			</fluent-data-grid-cell>
		</fluent-data-grid-row>
	{:else}
		<fluent-data-grid-row role="row">
			<fluent-data-grid-cell grid-column="3" style="grid-column: 1 / -1;">
				<div class="flex flex-col items-center justify-center py-16 text-gray-400 w-full">
					<p class="text-sm font-medium mb-1">No events yet</p>

					<fluent-button
						appearance="accent"
						on:click={() => {
							selectedEvent = null;
							openPanel = true;
						}}
					>
						Create your First Event
					</fluent-button>
				</div>
			</fluent-data-grid-cell>
		</fluent-data-grid-row>
	{/each}
{:catch error}
	<fluent-data-grid-row role="row">
		<fluent-data-grid-cell grid-column="3" style="grid-column: 1 / -1;">
			<div class="flex flex-col items-center justify-center py-16 text-red-500 w-full">
				<p class="text-sm font-medium mb-1">Failed to load events</p>
				<p class="text-xs">{error?.message}</p>
			</div>
		</fluent-data-grid-cell>
	</fluent-data-grid-row>
{/await}
			</fluent-data-grid>
		</div>
	</div>
</div>

<ManageEventPanel bind:open={openPanel} event={selectedEvent} />
