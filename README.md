# Slicele
The daily CAD game!

- nate (np3)

## Tech stack

- [React](https://react.dev) 19 + TypeScript
- [Vite](https://vite.dev) for dev server and builds
- [Tailwind CSS](https://tailwindcss.com) v4
- [oxlint](https://oxc.rs) for linting

## Getting started

```bash
git clone https://github.com/Np3-0/slicele.git
cd slicele
npm install
npm run dev
```

Then open the URL Vite prints (usually http://localhost:5173).

## Scripts

| Command           | What it does                              |
| ----------------- | ----------------------------------------- |
| `npm run dev`     | Start the dev server with hot reload      |
| `npm run build`   | Type-check and build for production       |
| `npm run preview` | Serve the production build locally        |
| `npm run lint`    | Lint the code with oxlint                 |

## Project structure

```
src/
  App.tsx               App root
  main.tsx              Entry point
  index.css             Global styles (Tailwind)
  components/
    Mainpage.tsx        Main page
public/                 Static assets (favicon, icons)
```

## Credits

This README was written by a frankly unreasonable number of AI agents. See the commit for the full list.
