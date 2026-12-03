# christianlebeck.com

A one-page personal site. Its job: let someone who heard about Christian
confirm who he is in 30 seconds, then send them to LinkedIn.

## Updating content

All text, projects and experience live in [`content/profile.ts`](content/profile.ts).
Edit it and push to `main`; Vercel redeploys automatically. Images go in
`public/images/`.

## Development

```bash
yarn install
yarn dev
```

`yarn lint`, `yarn typecheck` and `yarn build` must pass before merging.

Built with Next.js (App Router), Tailwind CSS and Vercel Analytics, which
records clicks on the LinkedIn links as the `LinkedIn click` event.
