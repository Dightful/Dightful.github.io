# Matthew Dawson — Selected Work

A static portfolio built with HTML, CSS and JavaScript. It includes eleven staggered project entries, scroll-based colour themes and fullscreen project views with source excerpts.

## Run locally

Open `index.html` in a browser, or serve the folder with

```sh
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Publish on GitHub Pages

1. Push these files to a GitHub repository.
2. Open the repository’s **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select your branch and the **/ (root)** folder, then save.

No build step or server-side runtime is required.

## Edit the portfolio

- Project titles, descriptions, colours and links are in `app.js`.
- Source excerpts and their original line numbers are in `snippets.js`.
- Layout and responsive styling are in `style.css`.
- Browser captures and project output are in `assets/`.

The illustrated previews are custom artwork. The Route Looper, Enigma and 2048 images are supplied screenshots. Sorting and Snake use supplied videos. Both Raspberry Pi projects use hardware photos from their repositories; Hardware Diagnostics also has a demonstration video. The Threaded Card Game uses a diagram from the project brief. One-Path and Poetry Rhyme Tool screenshots are captures of the locally running projects. MOT Predictor is in progress.

GitHub links retain the existing account name because it owns the repositories.

## Running Enigma on the web

GitHub Pages serves static files and cannot execute a C++ server process. To use a C++ backend, extract the rotor logic from the interactive console program into a small library and expose it through an HTTPS API hosted separately. The portfolio can send validated text and rotor settings to that API with `fetch`. Configure CORS for the portfolio origin and keep each request's rotor state isolated.

An alternative is to compile the portable C++ logic with Emscripten to WebAssembly and call it from JavaScript in the browser. The generated JavaScript and Wasm files can be hosted on GitHub Pages. The console prompts would need a browser interface and the core logic would need an exported function.

These are integration options. No live Enigma service is deployed by this portfolio.

References

- [GitHub Pages documentation](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site)
- [Emscripten C++ and JavaScript integration](https://emscripten.org/docs/porting/connecting_cpp_and_javascript/embind.html)

## Smoke test

With Node.js 22 or newer and Chrome installed, set `CHROME_PATH` to the Chrome executable and run

```sh
node tests/smoke.cjs
```

The test opens all eleven project views and checks the mobile layout.
