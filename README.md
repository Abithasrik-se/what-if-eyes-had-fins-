# What if eyes had fins?
## Song (already included)
To change it, replace `public/audio/suttum-vizhi.mp3`. Start time is `start` in `src/config.ts`.
## Run
`npm install` then `npm run dev`
## Deploy
Run `npx vercel --prod` in this folder, or import it from GitHub at vercel.com. You get one public URL.
## Replace the photo
Overwrite `public/images/eyes.webp`. Words and timing live in `src/config.ts`.
Components: chapters.tsx (intro with envelope, letter, eyes, dino, forever), Music.tsx (player), App.tsx (swipe navigation and progress dots).
Anyone with the link can see the photo, so share it only with him.
