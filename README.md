# Personal website

A plain HTML and CSS site. There is nothing to install or build.

## Preview

Double-click `index.html`, or run this in the site folder and open http://localhost:8000:

    python3 -m http.server

## Edit

| To change | Edit |
|---|---|
| Intro, updates, links or papers | `index.html` |
| Academic Lineage page | `lineage.html` |
| Colors | the variables at the top of `assets/css/style.css` |
| Portrait | replace `assets/images/profile.jpg` (square works best) |

**Add an update:** in `index.html`, copy one `<li>` block under "Updates" and put it at the top of the list.

**Add a paper:** copy one `<article class="paper">` block into the right research area. Put its image in `assets/images/` (16:10, at least 400 px wide).

**Add a profile link:** copy the `<li>` line under the email address and change the address and name.

The top menu and footer appear in both HTML files, so change them in both.

## Publish on GitHub Pages

1. On GitHub, create a **public** repository named exactly `shaekhshithil.github.io`.
2. Choose "uploading an existing file" and drag in `index.html`, `lineage.html`, `README.md` and the `assets` folder. Commit.
3. Open Settings > Pages. If no site is listed, choose "Deploy from a branch", then `main` and `/ (root)`, and save.
4. After a few minutes the site is at `https://shaekhshithil.github.io`.

To update it later, upload the changed files again.
