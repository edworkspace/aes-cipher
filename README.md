# AES Cipher — PWA

> Client-side AES-256-GCM encryption & decryption. No data ever leaves your device.

## Features

- 🔒 AES-256-GCM encryption via the Web Crypto API
- 🔑 Passphrase mode (PBKDF2-SHA256, 310k iterations) or random 256-bit key mode
- 📦 Outputs a portable JSON bundle — self-describing, easy to share
- 📵 **Fully offline after first visit** — installable PWA
- 🚫 Zero tracking, zero analytics, zero dependencies

## Deploy to GitHub Pages (5 minutes)

### Option A — New repo

1. Create a new repo on GitHub (e.g. `aes-cipher`)
2. Upload all files from this folder keeping the structure:
   ```
   index.html
   manifest.json
   sw.js
   icons/
     icon-192.png
     icon-512.png
   ```
3. Go to **Settings → Pages → Source** → set branch to `main`, folder to `/ (root)`
4. Save — your app is live at `https://<username>.github.io/<repo>/`

### Option B — Git CLI

```bash
git init
git add .
git commit -m "feat: AES Cipher PWA"
gh repo create aes-cipher --public --push --source=.
# Then enable Pages in repo Settings → Pages
```

### Option C — Drag & drop

Use [github.dev](https://github.dev) or drag the folder into a new repo on github.com.

---

## File structure

```
├── index.html      ← App + PWA meta tags + SW registration
├── manifest.json   ← PWA manifest (name, icons, theme)
├── sw.js           ← Service worker (offline cache)
└── icons/
    ├── icon-192.png
    └── icon-512.png
```

## Offline behaviour

On first visit, the service worker caches `index.html`, `manifest.json`, the icons, and all Google Fonts. Every subsequent visit — including with no internet — loads instantly from cache.

## Security notes

- All crypto runs in the browser via `window.crypto.subtle` — no server involved
- Passphrase is never stored or transmitted
- Random keys are generated with `crypto.getRandomValues`
- The JSON bundle carries all metadata needed to decrypt (except the passphrase/key)
