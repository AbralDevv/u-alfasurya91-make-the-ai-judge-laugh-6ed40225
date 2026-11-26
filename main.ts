import { mkdirSync, writeFileSync } from 'node:fs';

const ENTRY: string =
  'Our CEO Brad announced a "12% right-sizing" in #general with replies disabled, and I proudly beat 200 coworkers to the rocket emoji, 90 seconds before IT locked my laptop.';

mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', ENTRY, 'utf8');
