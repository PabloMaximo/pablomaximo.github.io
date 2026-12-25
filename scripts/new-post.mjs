import { writeFile } from 'node:fs/promises';

const title = process.argv.slice(2).join(' ').trim();
const slug = title.normalize('NFKD').replace(/\p{M}/gu, '').toLowerCase()
  .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

if (!slug) {
  console.error('Usage: npm run new -- "Your essay title"');
  process.exit(1);
}
const path = 'src/content/writing/' + slug + '.draft.md';
const today = new Date().toISOString().slice(0,10);
const template = `---
title: ${JSON.stringify(title)}
description: "Add a one-sentence introduction."
date: ${today}
topic: Engineering
cover: /art/monolith.webp
draft: true
---

Start writing here.
`;
try {
  await writeFile(path, template, {flag:'wx'});
  console.log('Draft created in ' + path);
} catch(error) {
  if (error.code !== 'EEXIST') throw error;
  console.error('A post already exists at ' + path);
  process.exitCode = 1;
}
