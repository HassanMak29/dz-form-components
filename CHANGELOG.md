# Changelog

All notable changes to this project are documented here.
This project follows [Semantic Versioning](https://semver.org/).

## [2.0.0] — 2026-12-11

### Breaking

- **Tailwind CSS v4 is now required for class merging.** `tailwind-merge` was
  upgraded from v2 to v3, which [drops Tailwind CSS v3 support](https://github.com/dcastil/tailwind-merge/releases/tag/v3.0.0)
  in favour of Tailwind CSS v4 class semantics. The bundled `dist/styles.css`
  was already built with Tailwind v4, so components render correctly either way;
  what changes is that `className` overrides of **v4-only utilities** no longer
  collapse against the internal classes on a Tailwind v3 setup.

  If you are still on Tailwind CSS v3, stay on `dz-form-components@1`.

### Changed

- `tailwind-merge` `^2.6.0` → `^3.7.3`
- `@radix-ui/react-select` `^2.1.4` → `^2.4.4`
- `react` / `react-dom` dev baseline → 19.3; peer range unchanged
  (`^18.0.0 || ^19.0.0`)
- Tooling: Vitest 5, tsup 9, TypeScript 6, Tailwind CLI 4.3, jsdom 31,
  Testing Library (jest-dom 8)
- Prettier + Husky + lint-staged added; the repository is now formatted on commit
- Build target pinned to Node 18 so the published output keeps matching the
  declared `engines` floor

### Fixed

- Runtime dependencies (`@radix-ui/react-select`, `tailwind-merge`) had been
  moved to `devDependencies`, which caused tsup to bundle them — and `react-dom`
  — into `dist`. The bundle had grown from 228 KB to 599 KB and risked duplicate
  React copies in consumers. Both are back in `dependencies`, and
  `test/manifest.test.ts` now fails if a runtime dependency is moved to devDeps.

## [1.0.0] — 2026-06-02

- Initial release: `WilayaSelect`, `CommuneSelect`, `AlgerianPhoneInput`,
  `RCInput`, `NIFInput`.
