> [!CAUTION]
> Recoil is archived and incompatible with React 19. This example requires
> React 18; upgrading React or React DOM to 19, including via `vp up -L`, causes
> a runtime error. See [Recoil's React 19 issue](https://github.com/facebookexperimental/Recoil/issues/2318).

# Recoil todo example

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
