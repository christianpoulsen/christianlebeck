# christianlebeck.com

A small personal site. Its job: give someone who heard about Christian a feel
for what it's like to work through a problem with him, then send them to
LinkedIn for titles, dates and contact.

- **Homepage:** a plain introduction, one question he is curious about with a
  sketch, and links to the stories and LinkedIn.
- **Selected experiences** (`/experiences`): short first-person stories.

## Updating content

Homepage text lives in [`content/profile.ts`](content/profile.ts) and the
stories in [`content/experiences.ts`](content/experiences.ts). The sketch is
`components/WorkshopSketch.tsx`. The link preview (`app/opengraph-image.tsx`)
and the favicons are typographic and use the bundled Instrument Serif font in
`assets/fonts/` (SIL Open Font License).
Edit it and push to `main`; Vercel redeploys automatically.

## Development

```bash
yarn install
yarn dev
```

`yarn lint`, `yarn typecheck` and `yarn build` must pass before merging.

Built with Next.js (App Router), Tailwind CSS and Vercel Analytics, which
records clicks on the LinkedIn links as the `LinkedIn click` event.
