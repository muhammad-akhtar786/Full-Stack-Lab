# Lab 14 screenshots

The Playwright walkthrough saves full-page PNGs from the running apps to `contacts/` and `bookshelf/` here.

Install dependencies in both Vite projects and then run from `lab14-contacts`:

```sh
npx playwright install chromium
npm run capture
```

Pass `-- contacts` or `-- bookshelf` to capture one app. See the [Redux DevTools guide](../lab14-contacts/docs/README.md) for the graded action history and state diff screenshot.

To use an installed Brave browser on Linux, run this from `lab14-contacts` after `npm install`:

```sh
BRAVE_PATH="$(command -v brave-browser)" npm run capture
```

With `BRAVE_PATH` set to the Brave executable, Playwright runs Brave directly and the Chromium download step can be skipped.

If a Vite server is already running, pass its URL to reuse it. For example, to capture only a running BookShelf app:

```sh
BOOKSHELF_URL=http://localhost:5173 BRAVE_PATH="$(command -v brave-browser)" npm run capture -- bookshelf
```

Use `CONTACTS_URL` with `-- contacts` for the Contact Manager.
