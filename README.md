# Hoshiyar Tech — Technical Blog (Vite + React)

Hindi + English me technical blogs likhne/padhne wali site.

## Chalane ka tarika

Node portable path (is PC par admin install block hai, isliye portable use ho raha hai):

```powershell
$nodeDir = "C:\Users\ndnay\AppData\Local\Temp\opencode\nodejs\node-v22.18.0-win-x64"
$env:Path = "$nodeDir;$env:Path"
Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass -Force
npm run dev   # http://localhost:5173
npm run build # production build -> dist/
```

## Features

- **Home + Search + Category filter** (`src/pages/Home.jsx`)
- **Blog detail** with Markdown render + code highlight (`src/pages/Post.jsx`)
- **Admin Login** — default `admin` / `hoshiyar123` (`src/lib/auth.jsx`, `src/pages/Login.jsx`)
- **Write / Edit** — Markdown editor + live Preview + toolbar (`src/pages/Write.jsx`)
- **Admin Dashboard** — sab blogs, delete, password change (`src/pages/Admin.jsx`)
- **Markdown** via `marked` + `DOMPurify` (`src/lib/markdown.js`)
- **Storage** — blogs `localStorage` me (purani CDN site se auto-migrate) (`src/lib/store.js`)

## Routes

| Route | Kaun dekh sakta hai |
|---|---|
| `/` | sab |
| `/post/:id` | sab |
| `/login` | sab |
| `/write`, `/edit/:id`, `/admin` | sirf admin (login ke baad) |

## Purani CDN wali site

`legacy-cdn.html` me surakshit hai — bina Node ke direct browser me khulti hai.
