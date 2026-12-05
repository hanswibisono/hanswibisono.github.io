# hanswibisono.github.io

My personal site, built with [Astro](https://astro.build) and published to GitHub Pages automatically on every push to `main`.

Every entry is a Markdown file in `src/content/`. Anything marked **Placeholder** is a guess for you to replace.

## Add a blog post
Create `src/content/writing/my-post-title.md` (the file name becomes the URL):

```md
---
title: "My post title"
date: 2026-12-05
description: "One-line summary (optional)"
draft: false   # set true to hide it
---
Write the post here in Markdown.
```

## Log a book
Create `src/content/reading/book-name.md`:

```md
---
title: "Book Title"
author: "Author Name"
category: thinking    # society | thinking | philosophy | fiction
status: finished      # reading | finished | want-to-read
finished: 2026-12-01  # optional
rating: 4             # optional, 1-5
# cover: "https://...jpg"  # optional; otherwise found automatically on Open Library
---
Optional notes.
```

## Add a project or a job
Copy any file in `src/content/projects/` or `src/content/experience/` and edit it. `order` controls position (lower shows first).

You can do all of this from github.com: open the folder, click **Add file → Create new file**, paste the template, and commit. The site updates in about a minute.

## Run locally (optional)
```sh
npm install
npm run dev   # http://localhost:4321
```

## Custom domain
1. Add your domain to `public/CNAME` (just the domain, e.g. `example.com`).
2. Change `site` in `astro.config.mjs` to `https://example.com`.
3. At your registrar, point DNS to GitHub Pages (A records to 185.199.108.153, .109.153, .110.153, .111.153, and a `www` CNAME to `hanswibisono.github.io`).
4. In the repo's Settings → Pages, enter the domain and tick **Enforce HTTPS**.
