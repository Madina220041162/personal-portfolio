# Madina Akbari portfolio

Use Node.js 24 and npm. In this folder run `npm ci`, then `npm run dev`. Open the local URL printed by Next.js. Run `npm run build` to type-check and export the static site into `out/`. To preview it, run `python -m http.server 8080 --directory out`.

## Editing

- Edit app/data.ts for biography, research, accuracy, projects, skills, experience, education, leadership, awards, languages and social links. Section components and contact form live in app/page.tsx. The form opens a draft in the visitor's mail app. It does not submit to a server.
- Replace public/images/hero-portrait.webp with a transparent monochrome cutout (roughly 1000 × 1300). Replace public/images/about.webp with a vertical photo. Update both alt texts and the figure caption in app/page.tsx. The bundled illustrations are temporary. Running portrait.cjs overwrites both files with placeholders.
- Add compressed screenshots under public/images/projects and set the matching project's image field to a path such as `/images/projects/bookmyseat.webp`. Optional repo and demo fields take verified URLs. Leave them unset to hide links. The All view includes research. Set social.linkedin only with a verified profile.
- Store public certificates in public/certificates and research artwork in public/images/research. Files in public are accessible to everyone.
- Replace public/Madina_Akbari_CV.pdf with the approved CV. The current two-page draft uses the supplied information. Running `node cv.cjs` regenerates it from data.ts and overwrites the PDF. This requires Chrome.
- For local browser checks start the dev server with `npm run dev -- -p 3117` and run `node check.cjs` with Chrome installed.

## Vercel

Import the repository in Vercel and choose portfolio as the root directory if using the parent repository. Select Next.js, use npm ci and npm run build, and use out for the static output directory. Review the preview deployment, PDF, portrait, mobile navigation and email draft before promoting to production. No secrets or backend are required.
