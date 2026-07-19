# Deploy portfolio to tharani.wwcs.in (Plesk / IIS)

## Fix for "internal server error" (500)

The most common causes:

1. **Duplicate MIME types in web.config** — fixed in latest zip (uses `<remove>` before `<mimeMap>`).
2. **Node.js enabled on the domain** — must be **disabled** for a static site.
3. **Files uploaded to a subfolder** — `index.html` must be in `httpdocs` root.

## Upload steps

1. Build locally (or use the provided zip):
   ```bash
   cd portfolio
   npm run build
   ```
2. Upload **everything inside `dist/`** to Plesk → `tharani.wwcs.in` → **httpdocs**:
   - `index.html`
   - `web.config`
   - `assets/` folder
   - `profile.jpg`
   - `Tharani_Resume.docx`
   - `favicon.svg`
3. Plesk → **Hosting Settings** → turn **off** Node.js / Application Server for this domain.
4. Plesk → **Apache & nginx Settings** — leave defaults; IIS uses `web.config`.

## Verify

- https://tharani.wwcs.in/ → portfolio loads
- https://tharani.wwcs.in/profile.jpg → photo loads
- https://tharani.wwcs.in/Tharani_Resume.docx → resume downloads

## If still failing

- Replace `web.config` temporarily with only:
  ```xml
  <?xml version="1.0" encoding="utf-8"?>
  <configuration>
    <system.webServer>
      <httpErrors errorMode="Detailed" />
    </system.webServer>
  </configuration>
  ```
  Reload the site — if it works, the issue was rewrite or mimeMap; use the full fixed `web.config` from the zip.

- Ensure **URL Rewrite** module is installed in IIS (same as finance.wwcs.in).
