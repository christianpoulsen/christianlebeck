# christianlebeck.com

A small personal site. Its job: give someone who heard about Christian a feel
for what it's like to work through a problem with him, then send them to
LinkedIn for titles, dates and contact.

- **Homepage:** Christian's own text. A greeting and an opening paragraph,
  then four sections that each start with one of their own lines set large
  and have a hand-drawn sketch, then a link to LinkedIn.
- **Selected experiences** (`/experiences`): short first-person stories in
  Christian's own words. Hidden (404, and no homepage link) until at least one
  story in `content/experiences.ts` is marked `ready: true`.

The words on the site should be Christian's own. AI can help with structure,
code and light editing, but not supply the substance.

## Updating content

Homepage text lives in [`content/profile.ts`](content/profile.ts) and the
stories in [`content/experiences.ts`](content/experiences.ts). The link preview
(`app/opengraph-image.tsx`) and the favicons are typographic and use the
bundled Instrument Serif font in `assets/fonts/` (SIL Open Font License).

Edit the content and push to `main`; Vercel redeploys automatically.

## Sketches

The sketches are drafts, drawn by
[`scripts/generate-sketches.mjs`](scripts/generate-sketches.mjs) with rough.js.
To change one, edit its function in the script and run:

```bash
yarn sketches
```

That rewrites `components/sketches/data.ts`, which `components/Sketch.tsx`
renders. Which sketch goes with which section is set in `content/profile.ts`.

## Development

```bash
yarn install
yarn dev
```

`yarn lint`, `yarn typecheck` and `yarn build` must pass before merging.

Built with Next.js (App Router), Tailwind CSS and Vercel Analytics, which
records clicks on the LinkedIn links as the `LinkedIn click` event.
