# Recoil todo example

This example uses React 18 because Recoil 0.7.7 accesses React internals that
are unavailable in React 19. Do not upgrade React or React DOM to 19 while
using Recoil.

## End-to-end tests

Install the Chromium browser once after installing dependencies:

```sh
vp exec playwright install chromium
```

Run the end-to-end tests with:

```sh
vp run test:e2e
```

This builds the app and starts a preview server on port 4173 for the tests.
