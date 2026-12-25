# Pablo Máximo

Personal CV and writing archive at https://pablomaximo.github.io/. Built with Astro and hosted by GitHub Pages from the root of the main branch. The source branch holds the Astro project and the generated docs folder.

## Write and publish

Use Node.js 22.12 or newer. Clone this repository with the source branch checked out, run `npm ci` and start a local server with `npm run dev`.

1. Run `npm run new -- "Your essay title"`. The new file in `src/content/writing/` ends in `.draft.md`, which Git ignores. Keep private artwork outside the repository.
2. Update its title, date, topic, description and cover. A landscape cover goes under `public/art/`. Every file in that directory is public. Write the essay in Markdown below the front matter.
3. Review the essay locally. When ready to publish, remove `.draft` from the filename and set `draft: false`. The filename is the article slug. Dates determine sort order, with no automatic scheduling.
4. Run `npm run check` and `npm run build`. Commit the new Markdown file, any new artwork, and the updated `docs/` directory, then push to the source branch.
5. Run `npm run publish:pages` from the source branch. This copies the committed contents of `docs/` to the root of main. GitHub Pages serves that static site.

The homepage and archive show the writing topics until the first essay is published. The homepage then lists the latest three essays. The archive and RSS feed update on each build.

## Profile

Update `src/profile.ts`, `src/pages/index.astro`, and `src/pages/cv.astro` for profile changes. Replace `public/Pablo-Maximo-CV.pdf` with a public copy when updating the downloadable résumé. Run the build and commit source and output together.

## Design

The illustrations were generated for this website. Newsreader, DM Sans, and IBM Plex Mono are served locally. Their licenses are included in `public/licenses/`.
