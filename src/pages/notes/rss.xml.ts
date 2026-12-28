import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';
import { getNotes, tagLabels } from '../../lib/notes';
import { CATEGORIES, NOTES_DESCRIPTION } from '../../notes';
import { SITE } from '../../site';

export const GET: APIRoute = async ({ site }) => {
  const notes = await getNotes();

  return rss({
    title: `Notes · ${SITE.name}`,
    description: NOTES_DESCRIPTION,
    site: new URL('/notes/', site),
    items: notes.map((note) => ({
      title: note.data.title,
      description: note.data.description,
      pubDate: note.data.date,
      link: new URL(`/notes/${note.id}/`, site).href,
      categories: [CATEGORIES[note.data.category], ...tagLabels(note).map(({ label }) => label)],
    })),
    customData: '<language>en-us</language>',
  });
};
