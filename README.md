# lauraburroughs.com

Professional portfolio website for Laura Burroughs.

## Tech Stack

- Eleventy 3.2
- Nunjucks
- HTML5, CSS3, and vanilla JavaScript
- Node.js 24 LTS
- npm
- GitHub Pages
- Cloudflare DNS

## Local Development

### Prerequisites

- Git
- Node.js 24 LTS
- npm

### Install Dependencies

    npm ci

### Start Development Server

    npm run dev

Preview the website at http://localhost:8080.
Changes to source files trigger automatic rebuilds
and browser updates.

### Production Build

    npm run build

Generated website files are placed in `_site/`.

## Repository Structure

- `src/` — Website source files
- `src/_data/` — Shared site data
- `src/_includes/layouts/` — Page templates
- `src/_includes/components/` — Reusable components
- `src/assets/` — Styles, scripts, fonts, and images
- `src/work/` — Work index and case studies
- `_site/` — Generated website (not tracked)
- `eleventy.config.js` — Build configuration
- `CNAME` — Custom domain configuration

## Development Conventions

- Edit source files, never generated output.
- Commit package-lock.json for reproducible builds.
- Keep dependencies minimal.
- Prioritize accessibility and maintainability.

## Deployment

GitHub Pages with a custom domain.
Automated deployment through GitHub Actions is planned.
