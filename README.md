# Algorithms, Frame by Frame

By Chelsea Troy

A walkthrough-first algorithms book. Every algorithm runs step by step beside its explanation, with
predict-then-check cards, quizzes, and Python that runs in the browser.

**Read it:** https://chelseatroy.github.io/algorithms-frame-by-frame/

## How it's built

- `docs/` is the site. Github Pages builds it with Jekyll on every push to `main` (`.github/workflows/pages.yml`).
- Preview locally: `cd docs && python3 -m http.server 8765`, then open http://localhost:8765/.
- `tools/shoot.mjs` takes screenshots, `tools/pycheck.mjs` runs every Python cell, and `tools/quizcheck.mjs` clicks every quiz option. They need Playwright.

## License

All of this book, and any code it references, carries a creative commons ShareAlike license (CC by-SA).

There are basically four terms you can mix and match in a license:

- Attribution (credit the creator—almost all licenses automatically carry this term)
- ShareAlike (anything using this must carry the same license as this does)
- NonCommercial (don’t sell anything using this)
- NoDerivs (don’t adapt, modify, or remix this)

You can quote my stuff and then sell it (multiple people do it), but when you do, please credit me, and your work automatically can also be remixed and sold.

One exception: two chapters use data that other people put together. They’re the food prices and nutrients in Linear Programming (`docs/assets/stigler.py`) and the map of deaths and pumps in Computational Geometry (`docs/assets/snow.py`). My license doesn’t cover that data. It keeps its own terms, so check those before you reuse it.

The exact version is CC BY-SA 4.0. The full legal text is in [LICENSE](LICENSE).
