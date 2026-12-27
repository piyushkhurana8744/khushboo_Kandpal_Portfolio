# Khushboo Kandpal, portfolio

One-page portfolio built with Next.js. No database, no environment variables needed.

## Run it on your laptop

You need Node.js 20.9 or newer.

    npm install
    npm run dev

Open http://localhost:3000

## Put it online (GitHub and Vercel)

1. Create a new empty repository on GitHub.
2. In this folder:

       git init
       git add .
       git commit -m "Portfolio website"
       git branch -M main
       git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO.git
       git push -u origin main

3. On vercel.com choose Add New, Project, import the repository and press Deploy. Keep every setting as it is.
4. The free address (`something.vercel.app`) can be changed under Settings, Domains.

If you add your own domain, set `NEXT_PUBLIC_SITE_URL` to it in Vercel (for example `https://khushbookandpal.com`) so link previews use it.

## Change things

| What | Where |
| --- | --- |
| Text, numbers, links | `data/portfolio.ts` |
| Reel links on the covers | `href` next to each cover in `data/portfolio.ts` |
| Photos | `public/images` (keep the same file name, and update its size in `data/image-sizes.ts` so it is never cropped) |
| Résumé | `public/Khushboo-Kandpal-Resume.pdf` (keep the same file name) |
| Colours | the top of `app/globals.css` |

The hero and About photos are transparent sticker cut-outs: `khushboo-sticker.webp` and `khushboo-blazer-sticker.webp`. Replace them with other cut-outs under the same names.

Animations live in `components/Motion.tsx` and the last part of `app/globals.css`. They switch off for people who ask their device for reduced motion.
# khushboo_Kandpal_Portfolio
