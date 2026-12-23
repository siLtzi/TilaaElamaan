This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Instagram feed

Connect the Instagram account in [Behold](https://behold.so/), create a JSON feed for up to six posts and enable the desired post types. Set `BEHOLD_FEED_URL=https://feeds.behold.so/FEED_ID` in the server environment and redeploy. If using Behold's domain whitelist, permit server-side requests according to Behold's settings.

In Studio, open **Etusivu → Instagram-kuvat**, enter the profile URL and choose the automatic Behold feed. Until then, existing manual images remain in use. The server caches the feed for six hours and falls back to the last good data available to the process or to manual images on errors. No feed requests are made by browsers.

For multi-instance or serverless deployments, configure a shared persistent Next.js `remote` cache handler through the hosting provider; the built-in in-memory handler is per-instance and cannot guarantee the Behold request quota across instances or restarts. A deployment clears the Cache Components cache. Monitor Behold usage, including preview deployments. The last-good in-process fallback does not survive process restarts.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
