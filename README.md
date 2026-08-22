# vue-verse-ds

Vue 3 design system components.

## Install

```bash
npm install vue-verse-ds
```

Or from a GitHub tag:

```bash
npm install github:YOUR_USERNAME/VueVerseDS#v0.1.0
```

## Usage

```ts
// main.ts — once for the whole app
import "vue-verse-ds/style.css";
```

```vue
<script setup lang="ts">
import { VVButton, VVBtnType, VVBtnSize } from "vue-verse-ds";
</script>

<template>
  <VVButton :type="VVBtnType.Primary" :size="VVBtnSize.Medium" label="Save" />
</template>
```

## Peer dependency

- `vue` `^3.5.0`

## CI/CD & versioning

GitHub Actions workflows live in `.github/workflows/`:

| Workflow | When | What |
|---|---|---|
| `ci.yml` | PR / push to main | type-check + build |
| `release.yml` | Manual (Actions → Release → Run) | bump version, tag, GitHub Release, npm publish |
| `publish-tag.yml` | Push tag `v*.*.*` | build + npm publish |

### One-time setup

1. Push this repo to GitHub
2. Repo → **Settings** → **Secrets and variables** → **Actions**
3. Add secret: `NPM_TOKEN` = npm granular token (Read and write + Bypass 2FA)

### Release a new version

1. GitHub → **Actions** → **Release** → **Run workflow**
2. Choose bump:
   - `patch` → `0.1.0` → `0.1.1` (bug fixes)
   - `minor` → `0.1.0` → `0.2.0` (new features)
   - `major` → `0.1.0` → `1.0.0` (breaking changes)
3. Workflow will:
   - update `package.json` version
   - create git tag `vX.Y.Z`
   - create GitHub Release
   - publish to npm (if `publish_npm` is true)

### Manual tag publish

```bash
npm version patch -m "chore(release): %s"
git push && git push --tags
```

That triggers `publish-tag.yml`.
