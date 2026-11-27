# William Plancke — Portfolio

Nuxt 4 / Vue portfolio with projects, an About page and a Professional Networking blog. Posts are stored in TypeScript; no CMS, database or additional dependencies are required.

## Development

```sh
pnpm install
pnpm dev
pnpm lint
pnpm typecheck
pnpm build
```

## Add a Tech & Meet reflection

1. Copy the object from [`docs/session-template.txt`](docs/session-template.txt) into the `posts` array in [`app/data/posts.ts`](app/data/posts.ts).
2. Give it a unique, URL-safe `slug` (lowercase letters, numbers and hyphens). Replace the title, summary, date, speaker and text. The main blog page notes that all sessions took place at Howest University; individual posts do not repeat the location. Use `YYYY-MM-DD` for the actual event date.
3. Write **300–500 words** of reflection in `sections[].paragraphs`. Check the length in your editor before publishing; assignment requirements and word counts are not displayed on the public website.
4. Put a real photograph of yourself at the event in `public/images/blog/`. Set `photo.src` to `images/blog/your-photo.jpg` (without `public/`). Add descriptive alt text and a caption. Photo URLs work with the GitHub Pages subdirectory as well as a root domain.
5. Leave `published: false` while drafting. Set it to `true` when ready. Preview `/blog` and `/blog/your-slug`, then commit and push to `main`.

Published posts automatically appear on the blog and the latest three appear on the homepage. Drafts have no public page, but their source is **not private** if the repository is public. Text is rendered as plain text, not Markdown or HTML. Use separate strings for separate paragraphs; use double-quoted strings or escape apostrophes where needed.

### Assignment checklist

- At least **4 physical events** during September 2026–May 2027 (first sit), or through August 2027 (second sit).
- Each reflection needs 300–500 words and a real photo of you with the speaker or in the venue.
- Online sessions may be documented with `format: 'Online'`, but do not count toward the minimum.
- Ask the module coordinator by email beforehand about relevance for events during an overseas internship.
- Track the number of qualifying events yourself and check word count, photographic evidence, relevance and deadlines before publishing. The public blog does not display assignment requirements or progress.
- No sessions are pre-filled: add only events you actually attended.

The About page is at `/about`. The required website-build post is at `/blog/how-i-built-this-portfolio`; update its hosting/domain section if your setup changes.

## Publishing

`.github/workflows/deploy-pages.yml` generates a static site and deploys it to GitHub Pages on pushes to `main`. Enable GitHub Pages with **GitHub Actions** as its source in repository settings. The workflow sets `NUXT_APP_BASE_URL=/wpl-portfolio/`; change it if the repository path changes, or use `/` for a root/custom domain.

Nuxt crawls the homepage links during prerendering to generate the blog index, published article routes and About page. To check the same static build locally:

```sh
NUXT_APP_BASE_URL=/wpl-portfolio/ pnpm exec nuxt build --preset github_pages
```

Find the public URL in GitHub **Settings → Pages**, verify all links and photos there, and use that URL for submission. A registered custom domain is optional; this repository does not establish that one has been purchased through Combell or Academic Software.
