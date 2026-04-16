import {
	deleteEventById,
	fetchAllEvents,
	createEvent,
	updateEventById
} from '$lib/server/remote-events';
import type { Actions, PageServerLoad } from './$types';
import { fail } from '@sveltejs/kit';

// export const load: PageServerLoad = async () => {
// 	const loadedEvents = await fetchAllEvents();
// 	return { events: loadedEvents };
// };

export const load: PageServerLoad = ({ depends }) => {
	depends('app:events');

	return {
		streamed: {
			events: fetchAllEvents()
		}
	};
};

export const actions: Actions = {
	save: async ({ request }) => {
		const formdata = await request.formData();

		const id = formdata.get('id');
		const title = formdata.get('title')?.toString();
		const description = formdata.get('description')?.toString();
		const date = formdata.get('date')?.toString();

		if (!title || !date) {
			return fail(400, { error: 'Title and Date are required' });
		}

		try {
			if (id) {
				const updated = await updateEventById(Number(id), { title, description, date });
				if (!updated) return fail(404, { error: 'Event not found' });
				return { success: true, type: 'update' };
			}

			const newEvent = await createEvent({ title, description, date });
			return { success: true, type: 'create', event: newEvent };
		} catch (err) {
			return fail(500, { error: 'Something went wrong' });
		}
	},

	delete: async ({ request }) => {
		const form = await request.formData();
		const id = Number(form.get('id'));
		if (!id) return fail(400, { error: 'Missing id' });

		try {
			await deleteEventById(id);
			return { success: true };
		} catch (err) {
			return fail(500, { error: 'Delete failed' });
		}
	}
};