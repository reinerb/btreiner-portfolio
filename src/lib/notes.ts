import { getCollection, type CollectionEntry } from 'astro:content';
import { CATEGORIES, TAGS } from '../notes';

export type Note = CollectionEntry<'notes'>;
export type Category = Note['data']['category'];
export type Tag = Note['data']['tags'][number];

const RESERVED = [...Object.keys(CATEGORIES), 'tags'];
const POSTS_FOR_TAG_PAGE = 3;

export async function getNotes(): Promise<Note[]> {
  const notes = await getCollection('notes');

  for (const { id } of notes) {
    if (RESERVED.includes(id)) {
      throw new Error(
        `Rename src/content/notes/${id}.mdx: /notes/${id}/ is a category or tag page.`,
      );
    }
  }

  return notes
    .filter((note) => import.meta.env.DEV || !note.data.draft)
    .sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

export function usedCategories(notes: Note[]): Category[] {
  const all = Object.keys(CATEGORIES) as Category[];
  return all.filter((category) => notes.some((note) => note.data.category === category));
}

export function tagsWithPages(notes: Note[]): Tag[] {
  const all = Object.keys(TAGS) as Tag[];
  return all.filter(
    (tag) => notes.filter((note) => note.data.tags.includes(tag)).length >= POSTS_FOR_TAG_PAGE,
  );
}

export function noteTopics({ data }: Note): string {
  const tags = data.tags.map((tag) => TAGS[tag]).join(', ');
  return `${CATEGORIES[data.category]} · ${tags.charAt(0).toUpperCase()}${tags.slice(1)}`;
}

const dateFormat = new Intl.DateTimeFormat('en-US', { dateStyle: 'long', timeZone: 'UTC' });

export const formatDate = (date: Date): string => dateFormat.format(date);

export const isoDate = (date: Date): string => date.toISOString().slice(0, 10);
