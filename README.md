# Codexo Tech

Source for **[gcvfernandez.github.io](https://gcvfernandez.github.io)**, a playground for tech and automation projects: write-ups of tools I build to automate everyday work.

## Posts

- [Building an Automatic Monthly Statement Tracker with n8n](https://gcvfernandez.github.io/posts/n8n-statement-automation/): pulling bills and password-protected credit card statements from Gmail and Drive into one Google Sheet with a local n8n workflow.

## How it's built

- [Jekyll](https://jekyllrb.com) with the [Chirpy](https://github.com/cotes2020/jekyll-theme-chirpy) theme
- Deployed to GitHub Pages by GitHub Actions ([`pages-deploy.yml`](.github/workflows/pages-deploy.yml)) on every push to `main`

Run it locally:

```bash
bundle install
bundle exec jekyll serve   # http://127.0.0.1:4000
```

Posts live in [`_posts/`](_posts), images in [`assets/`](assets).

## License

Theme: [MIT](LICENSE), by Cotes Chung. Posts and images © G Fernandez.
