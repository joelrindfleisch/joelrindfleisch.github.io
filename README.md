# joelrindfleisch.github.io

My splash page, styled as a bash prompt: <https://joelrindfleisch.github.io>

It is plain HTML, CSS and JavaScript in [`site/`](site), with no dependencies and no build step.

- **Preview:** open `site/index.html` in a browser.
- **Edit jobs, schools and links:** change the rows in `site/index.html`.
- **Deploy:** push to `master`. The [deploy workflow](.github/workflows/deploy.yml) publishes `site/` to
  GitHub Pages, and can also be run by hand from the Actions tab.

The deploy needs **Settings → Pages → Source** set to **GitHub Actions**.
