# Alamin Muhammad — Portfolio

A responsive React + Vite portfolio for Alamin Muhammad. The site uses editable data files for personal details, skills, projects, social profiles and contact details.

## Run locally

Requirements: Node.js 18+ and npm.

```bash
npm install
npm run dev
```

Create and verify a production build:

```bash
npm run build
npm run preview
```

The production output is written to `dist/`.

## Update portfolio content

- Personal name, introduction, location and CV PDF path: `src/data/personal.js`
- Profile image paths and portrait positioning: `src/data/personal.js`
- Skill groups: `src/data/skills.js`
- Project descriptions, screenshot galleries, technologies and URLs: `src/data/projects.js`
- Verified GitHub profile link in the hero: `src/data/socials.js`
- Email, GitHub, LinkedIn and WhatsApp contact links: `src/data/contact.js`

### Photographs and project screenshots

Add your real images using these exact paths:

- `public/images/profile/alamin-profile.jpg` — homepage portrait
- `public/images/profile/alamin-about.jpg` — About section portrait

Each project gallery has three screenshot slots. Add the files using these names, or edit the corresponding `screenshots` array in `src/data/projects.js` to match your filenames:

| Project | Screenshot folder |
| --- | --- |
| WatchPlug Kano | `public/images/projects/watchplug/` |
| Neelahs Yogo Fura | `public/images/projects/neelahs-yogo-fura/` |
| AmuQur'an | `public/images/projects/amuquran/` |
| AMUPAY | `public/images/projects/amupay/` |

Existing screenshots are configured directly from the files found in `public/images/`. WatchPlug Kano, Neelahs Yogo Fura and AmuQur'an each have three real images. No AMUPAY screenshot is present yet, so its project card displays a placeholder. Add future image files and matching entries to that project's `screenshots` array to expand its gallery. Loaded screenshots open in an accessible lightbox with close, previous/next and keyboard controls; no stock or generated images are used.

Projects and filter categories are managed in `src/data/projects.js`. Keep unknown details blank until they are verified; the site does not fabricate repository links, demo URLs, technologies or statistics. Add a confirmed repository or live URL to that project's `githubUrl` or `liveUrl`. Add future projects to the `projects` array and assign one of the existing category values.

### CV PDF

The CV download links use `/Alamin_Muhammad_CV.pdf`, matching `public/Alamin_Muhammad_CV.pdf`. Keep the PDF at that path when replacing it. The Resume section provides a browser preview and download link.

### Contact form

The form validates name, email and message in the browser, then opens a prefilled `mailto:` draft using `contact.email`. It does not send or store messages. Set `email` in `src/data/contact.js` before publishing. The same file accepts a GitHub URL, LinkedIn URL and WhatsApp URL. A real submission backend is not configured.

## Deploy to Cloudflare Pages

1. Push the project to a GitHub or GitLab repository.
2. In Cloudflare, open **Workers & Pages → Create → Pages → Connect to Git** and select the repository.
3. Use these build settings:
   - Framework preset: **Vite**
   - Build command: `npm run build`
   - Build output directory: `dist`
   - Root directory: `/` (the repository root)
4. Save and deploy. Cloudflare Pages installs the dependencies and publishes the contents of `dist/`.
5. For future updates, push to the connected branch; Cloudflare Pages will build and publish each update.

There are no environment variables required for this static portfolio. If a form service or API is added later, configure its public build-time variables in **Settings → Environment variables** and avoid committing secrets. The included `public/_redirects` file provides a fallback for page navigation.

### Custom domain

In the Pages project, open **Custom domains → Set up a custom domain**, enter the domain and follow Cloudflare’s DNS prompts. For a domain managed in Cloudflare, allow Cloudflare to create the DNS record and provision HTTPS. For an external DNS provider, add the requested CNAME record there and wait for DNS and certificate activation.
