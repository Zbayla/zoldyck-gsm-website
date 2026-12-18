# zoldyck-gsm-website

Zoldyck Family GSM: phone repair website and staff inbox

**Live:** GitHub Pages

## Structure
- `site/`: everything that gets published (open `site/index.html` in a browser to preview)
- `backend/schema.sql`: Supabase database setup for the contact form
- `docs/setup.md`: how to go live and edit content
- `.github/`: CI/CD workflows, Dependabot and the pull request template
- `CONTRIBUTING.md`: branch workflow and rollback

## Branches
`main` is production, `develop` is integration, and every change starts on its own `feature/…` or `fix/…` branch.
See [CONTRIBUTING.md](CONTRIBUTING.md).
