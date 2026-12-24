# bashyalamrit.com.np

Personal website for **Amrit Bashyal**, Computer Engineering Student. Built with plain **HTML, CSS, and JavaScript** — zero build step, zero frameworks, easy to host for free.

## Folder Structure

```text
bashyalamrit-site/
├── index.html          # Main page structure & content
├── css/
│   └── styles.css      # Light editorial design system
├── js/
│   └── main.js         # Menu, topic filter, accordion & project modal
├── assets/
│   ├── hero-desk.jpg       # Hero photograph
│   └── study-flatlay.jpg   # About section flat-lay photograph
├── favicon.svg         # Browser tab icon (AB monogram)
├── CNAME               # Custom domain for GitHub Pages
├── robots.txt          # Search engine crawling rules
└── sitemap.xml         # XML sitemap
```

## How to Edit Your Site

- **Update your bio, learning topics, or milestones:** edit the text directly in `index.html`.
- **Add or update project modal notes:** edit the `PROJECT_NOTES` object inside `js/main.js`.
- **Add email or GitHub later:** open `index.html`, search for `OPTIONAL FUTURE LINKS`, and add them inside the `#connect` section (Facebook, LinkedIn, and Instagram are already included).
- **Adjust colors or fonts:** edit the CSS variables under `:root` at the top of `css/styles.css`.

## How to Put It Live on `bashyalamrit.com.np` (Free)

### Option 1: GitHub Pages (Recommended with Cloudflare DNS)
1. Repository: `https://github.com/AmritBashyal-1/bashyalamrit.com.np` (public).
2. All files inside `bashyalamrit-site/` live at the root of the `main` branch.
3. Go to **Settings → Pages → Build and deployment → Source: Deploy from a branch (`main` / root)**.
4. Under **Custom domain**, enter `bashyalamrit.com.np` (the included `CNAME` file handles this automatically).
5. Point your `.com.np` domain's DNS nameservers at **Cloudflare** (free plan) via [register.com.np](https://register.com.np/), then add these DNS records in Cloudflare:
   - **A** record `@` → `185.199.108.153`
   - **A** record `@` → `185.199.109.153`
   - **A** record `@` → `185.199.110.153`
   - **A** record `@` → `185.199.111.153`
   - **CNAME** record `www` → `amritbashyal-1.github.io`
6. Back in GitHub Pages settings, enable **Enforce HTTPS** once DNS propagates.

### Option 2: Cloudflare Pages or Netlify
- **Cloudflare Pages:** connect your GitHub repo or drag-and-drop the `bashyalamrit-site/` folder, then add `bashyalamrit.com.np` under **Custom domains**.
- **Netlify:** drag-and-drop the `bashyalamrit-site/` folder on Netlify Drop, then connect `bashyalamrit.com.np` in **Domain management**.

## Local Preview

Open `index.html` directly in any browser, or serve locally with Python:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.
