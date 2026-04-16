<script lang="ts">
	import { enhance } from '$app/forms';
	import { invalidateAll } from '$app/navigation';

	export let open = false;
	export let event: any = null;

	let title = '';
	let description = '';
	let dateTime = '';
	let loading = false;
	let deleting = false;
	let showConfirm = false;

	$: if (event) {
		title = event.title ?? '';
		description = event.description ?? '';
		dateTime = event.date?.slice(0, 16) ?? '';
	} else {
		title = '';
		description = '';
		dateTime = '';
	}

	const minDateTime = (() => {
		const now = new Date();
		const pad = (n: number) => n.toString().padStart(2, '0');
		return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(
			now.getDate()
		)}T${pad(now.getHours())}:${pad(now.getMinutes())}`;
	})();
</script>

{#if open}
	<div class="fixed inset-0 z-50 flex justify-end">
		<!-- overlay -->
		<div class="absolute inset-0 bg-black/30" on:click={() => (open = false)}></div>

		<!-- panel -->
		<div class="relative w-[400px] h-full bg-white shadow-xl p-6 flex flex-col">
			<h2 class="text-lg font-semibold mb-6">
				{event ? 'Edit Event' : 'Create Event'}
			</h2>

			<!-- SAVE FORM -->
			<form
				method="POST"
				action="?/save"
				use:enhance={() => {
					loading = true;
					return async ({ result, update }) => {
						await update();
						loading = false;

						if (result.type === 'success') {
							await invalidateAll();
							open = false;
						}
					};
				}}
				class="flex flex-col gap-4 flex-1"
			>
				{#if event}
					<input type="hidden" name="id" value={event.id} />
				{/if}

				<fieldset disabled={loading} class="flex flex-col gap-4 flex-1">

					<!-- Title -->
					<div class="flex flex-col">
						<label>
							Title<span class="text-red-500 ml-0.5">*</span>
						</label>
						<input name="title" bind:value={title} required class="border p-2 rounded" />
					</div>

					<!-- Description -->
					<div class="flex flex-col">
						<label>Description</label>
						<textarea name="description" bind:value={description} class="border p-2 rounded"></textarea>
					</div>

					<!-- Date -->
					<div class="flex flex-col">
						<label>
							Date<span class="text-red-500 ml-0.5">*</span>
						</label>
						<input
							type="datetime-local"
							name="date"
							bind:value={dateTime}
							min={minDateTime}
							required
							class="border p-2 rounded"
						/>
					</div>

					<!-- BUTTON ROW -->
					<div class="flex justify-between items-center mt-auto pt-4 border-t">

						<!-- DELETE BUTTON (no form here!) -->
						{#if event}
							<button
								type="button"
								on:click={() => (showConfirm = true)}
								class="text-white rounded px-2 py-1 bg-red-600"
								disabled={loading}
							>
								Delete
							</button>
						{:else}
							<div></div>
						{/if}

						<!-- RIGHT ACTIONS -->
						<div class="flex gap-2">
							<fluent-button type="button" on:click={() => (open = false)} disabled={loading}>
								Cancel
							</fluent-button>

							<fluent-button type="submit" appearance="accent" disabled={loading}>
								{loading ? 'Saving...' : 'Save'}
							</fluent-button>
						</div>
					</div>
				</fieldset>
			</form>
		</div>

		<!-- DELETE CONFIRM MODAL -->
		{#if showConfirm}
			<div class="absolute inset-0 bg-black/40 flex items-center justify-center p-2">
				<div class="bg-white p-10 rounded shadow">
					<p>Are you sure you want to delete?</p>

					<div class="flex justify-end gap-4 mt-3">
						<fluent-button on:click={() => (showConfirm = false)}>
							Cancel
						</fluent-button>

						<form
							method="POST"
							action="?/delete"
							use:enhance={() => {
								deleting = true;
								return async ({ result, update }) => {
									await update();
									deleting = false;

									if (result.type === 'success') {
										await invalidateAll();
										showConfirm = false;
										open = false;
									}
								};
							}}
						>
							<input type="hidden" name="id" value={event.id} />

							<button
								type="submit"
								disabled={deleting || loading}
								class="bg-red-600 py-1 px-2 rounded text-white"
							>
								{#if deleting}
									Deleting...
								{:else}
									Delete
								{/if}
							</button>
						</form>
					</div>
				</div>
			</div>
		{/if}
	</div>
{/if}