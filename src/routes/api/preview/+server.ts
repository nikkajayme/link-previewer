import type { RequestHandler } from '@sveltejs/kit';
import * as cheerio from 'cheerio';

export const POST: RequestHandler = async ({ request }) => {
	try {
		const { url } = await request.json();

		if (!url || !url.startsWith('http')) {
			return new Response(JSON.stringify({ error: 'Invalid URL' }), { status: 400 });
		}

		const res = await fetch(url, {
			headers: {
				'User-Agent':
					'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/117.0.0.0 Safari/537.36'
			}
		});

		if (!res.ok) {
			return new Response(JSON.stringify({ error: `Failed to fetch: ${res.status}` }), {
				status: 500
			});
		}

		const html = await res.text();
		const $ = cheerio.load(html);

		const title = $('meta[property="og:title"]').attr('content') || $('title').text() || '';
		const description = $('meta[property="og:description"]').attr('content') || '';
		const image = $('meta[property="og:image"]').attr('content') || '';

		if (!title && !description && !image) {
			return new Response(JSON.stringify({ error: 'No preview data found' }), { status: 404 });
		}

		return new Response(JSON.stringify({ title, description, image }), {
			headers: { 'Content-Type': 'application/json' }
		});
	} catch (err) {
		console.error(err);
		return new Response(JSON.stringify({ error: 'Failed to fetch preview' }), { status: 500 });
	}
};
