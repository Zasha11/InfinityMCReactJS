# Infinity Management Consultants — React site

The InfinityMC homepage, all five service categories, News & events, and Reading Room recreated in React and Vite. Components, content, artwork, local Inter font, brand tokens, and responsive Tailwind styling follow the original InfinityMC project. Runtime files are self-contained in this project; InfinityMC is unchanged.

## Run

From this directory:

```sh
npm install
npm run dev
```

```sh
npm run lint
npm run build
npm run preview
```

## Migrated pages

Home is at `/` and the Services index is at `/services`. All category overviews and detail pages are available through the home cards, Services index, and navigation menu.

| Category               | Overview                          | Detail pages | Supporting pages |
| ---------------------- | --------------------------------- | -----------: | ---------------: |
| Corporate Secretarial  | `/services/corporate-secretarial` |            6 |                5 |
| Accounts & Taxation    | `/services/accounts-taxation`     |            4 |                0 |
| Intellectual Property  | `/services/intellectual-property` |            5 |               10 |
| Loan & Licensing       | `/services/loan-licensing`        |            5 |                0 |
| International Services | `/services/international`         |            6 |                0 |

The 48 home and service routes include the homepage, Services index, five category overviews, 26 detail pages, and 15 supporting pages. Supporting pages cover incorporation ideas, timing and shelf companies; franchise questions; trademark registration, protection, clients and worldwide coverage; franchisor questions; and the complete 45-class Nice Classification reference.

Original FAQs, tables, in-page links, contact actions, external guidance, and YouTube preview links are preserved. Video previews retain a usable play link if the remote thumbnail fails.

News & events at `/news-events` includes 29 press, campaign, and event entries, full-size artwork links, related entries, section links, and the archived 2010 activities video.

Reading Room at `/reading-room` includes six topic pages and all 19 original articles. Source credits, reading times, tables, article text, and archive notes are preserved. Latest Business News remains an empty topic, matching the source. Topic URLs use `/reading-room/{category}` and article URLs use `/reading-room/{category}/{slug}`.

These 56 archive routes bring the app to 104 routes in total. Archive route metadata uses a lightweight manifest; full article bodies and archive data load with their pages. All 35 archive images and the activities video are local copies.

## Structure

- `src/App.jsx`: shared layout, page metadata, route focus management, fragment scrolling, and loading state.
- `src/routes.jsx`: all route definitions and metadata associations.
- `src/pages.jsx`: lazy page imports so visitors load detail-page code when needed.
- `src/components/layout`: page composition and content.
- `src/components/home`: introduction and slideshow.
- `src/components/services`: service-specific content, guidance, tables, and expandable questions.
- `src/components/reading-room`: the archive note and structured article renderer with scrollable table styles.
- `src/components/ui`: shared header, footer, link/image adapters, section headings, and back-to-top button.
- `src/lib`: shared service and archive data, article bodies, route metadata, office details, and image dimensions.
- `src/index.css`: shared brand tokens and local font.
- `public/images`, `public/fonts`, and `public/media`: copied original artwork, font, and archived video.

React Router handles internal navigation, browser back/forward, and direct links. When deploying `dist`, configure the static host to serve `index.html` for unknown request paths so refreshing a nested route works. Vite's development and preview servers already provide this fallback.

About is not migrated. Its existing links retain the original path and reach the not-found page until it is added. Original external destinations remain unchanged. Google Maps and YouTube thumbnails require an internet connection.
