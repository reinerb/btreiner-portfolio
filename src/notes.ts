export const CATEGORIES = {
  desk: 'Desk',
  workshop: 'Workshop',
  field: 'Field',
} as const;

export const CATEGORY_DESCRIPTIONS: Record<keyof typeof CATEGORIES, string> = {
  desk: 'Python, data, and web development, including plenty I’m still learning.',
  workshop: 'Electronics and other things I’m putting together by hand.',
  field: 'What I see when I’m out birding and hiking.',
};

export const TAGS = {
  python: 'Python',
  data: 'data',
  web: 'web',
  php: 'PHP',
  electronics: 'electronics',
  circuitpython: 'CircuitPython',
  radio: 'radio',
  glass: 'glass',
  birding: 'birding',
  hiking: 'hiking',
} as const;

export const NOTES_DESCRIPTION =
  'Short posts by Benjamin Reiner about what he’s learning and working on, mostly Python, data, and electronics.';
