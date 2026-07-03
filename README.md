# PalmView

PalmView is a premium luxury resort and villa website concept focused on tropical island stays, availability, reservations, travel inspiration, and high-end visual storytelling. It is built as a polished front-end experience with cinematic visuals, a dark resort-style interface, elegant typography, and clear paths for exploring stays or starting a reservation.

![PalmView homepage hero](./PalmView.png)

## Project Overview

The goal of PalmView is to make a resort website feel calm, expensive, and easy to move through. The home page opens with a large scroll-driven canvas hero, then moves into villa pricing, destination-style content, and strong reservation cues. The supporting pages keep the same visual language while giving each part of the site a clearer purpose: availability planning, destination browsing, gallery browsing, contact, support, and service-style landing pages.

This is currently a front-end project. It includes reservation forms, contact forms, route-level pages, visual transitions, and responsive layouts, but it does not include a live booking backend, payment processing, user accounts, or a deployed production URL.

## Key Features

- **Cinematic scroll hero**  
  The home page uses a 900-frame image sequence rendered on a `<canvas>` and controlled with GSAP ScrollTrigger. As the user scrolls through the hero, the frame sequence and overlay text progress together.

- **Premium dark resort theme**  
  The interface is built around a rich black background, soft white text, gold accents, glass-style panels, large image surfaces, and restrained spacing.

- **PalmView branded navigation**  
  The fixed rounded navbar includes the PalmView brand mark, primary navigation links, a Login link, and a Reserve button. The Reserve button opens a modal reservation form.

- **Availability / Dates page**  
  The Dates route is written as a stay-planning page. It focuses on checking arrival and departure dates, confirming availability, reviewing reservation details, and contacting the team for longer stays or private villa arrangements.

- **Villa and stay presentation**  
  The home page includes an `Exclusive Stays` pricing section with villa cards for Ocean Villas, Beach Residence, and Royal Estate.

- **Travel browsing page**  
  The Travel page presents destination cards such as Kyoto, Amalfi, Aspen, Mykonos, Bali, and Reykjavik. Double-clicking a destination opens a reservation modal with that destination’s title, price, and image.

- **Gallery experience**  
  The Gallery page uses a masonry-style image layout. Double-clicking an image opens a fullscreen lightbox powered by Framer Motion layout animations.

- **Contact page**  
  The Contact page includes resort contact details and a controlled contact form. Submitting the form currently shows a browser alert and clears the form.

- **Service-style landing pages**  
  The app includes routes for Private Aviation, Luxury Villas, Curated Experiences, and Global Concierge. These use a shared service page component with a parallax hero image, description, feature cards, and an inquiry modal.

- **Component-based structure**  
  The UI is split into reusable components for the header, footer, hero canvas, reservation modal, bento grid, pricing cards, generic content pages, service pages, and route-level pages.

- **Responsive layouts**  
  The project uses Tailwind responsive classes throughout the app, including stacked mobile layouts, multi-column desktop grids, responsive typography, and adaptive navigation visibility.

## Tech Stack

This project uses the tools that are currently listed in `package.json`:

- **React 19** for the interface
- **Vite 7** for local development and production builds
- **TypeScript** for typed app code
- **Tailwind CSS 3** for styling
- **React Router DOM** for client-side routes
- **Framer Motion** for modal, page, card, and gallery animations
- **GSAP** with ScrollTrigger for the scroll-driven hero sequence
- **Lenis** for smooth scrolling
- **React Hook Form**, **Zod**, and **@hookform/resolvers** are installed for form/schema workflows
- **clsx** and **tailwind-merge** for class name composition
- **ESLint** for linting
- **Netlify config** for static hosting and SPA redirects

## Folder Structure

```text
.
├── Frames/
│   ├── 0-10/
│   ├── 10-20/
│   └── 20-30/
├── public/
│   ├── _redirects
│   ├── hero-frames/
│   └── videos/
├── src/
│   ├── components/
│   ├── data/
│   ├── hooks/
│   ├── lib/
│   ├── pages/
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── Travel-company-main/
├── dist/
├── index.html
├── netlify.toml
├── package.json
├── tailwind.config.ts
├── tsconfig*.json
└── vite.config.ts
```

### Important folders

`src/components/`  
Reusable UI pieces. This is where the header, footer, hero canvas, reservation modal, pricing cards, bento grid, generic content page, service page, and supporting sections live.

`src/pages/`  
Route-level pages for Home, Travel, Gallery, Journal, and Contact.

`src/data/`  
Content arrays used by the interface, including travel cards, destinations, gallery items, and journal/blog data.

`src/hooks/`  
Custom hooks. The main hook is `useCanvasVideo`, which preloads and draws the hero frame sequence onto the canvas.

`src/lib/`  
Small shared utilities and schemas. `utils.ts` contains the class name merge helper, and `schema.ts` contains a Zod reservation schema.

`public/hero-frames/`  
The normalized hero image sequence used by the home page canvas. The app currently expects `900` files named like `ezgif-frame-001.png` through `ezgif-frame-900.png`.

`public/videos/`  
Local video assets used by the bento destination cards on the home page.

`Frames/`  
The source frame folders used to create the ordered hero sequence. These are source assets, while `public/hero-frames/` is the runtime path served by Vite.

`Travel-company-main/`  
A nested reference/copy of the project. The root app does not import from this folder, but it has been kept in the repo and mirrors several of the same page/content updates.

`dist/`  
Generated production output from `npm run build`. This folder is not hand-authored.

## Pages and Sections

### Home (`/`)

The home page is the main cinematic experience. It starts with a sticky scroll section that renders the 900-frame canvas hero. The hero includes the overlay phrases `EXPLORE PARADISE`, `We have financing plans.`, and `YOU DESERVE IT`, plus a contact CTA. Below the hero, the page includes the `Exclusive Stays` pricing section and the video-backed bento destination grid.

### About (`/about`)

The About page uses the shared generic page layout with a large rounded hero image card. Its highlight card has been tailored to PalmView with details such as private island hospitality, luxury villa stays, personal reservation support, thoughtful guest experiences, and arrival planning.

### Dates / Availability (`/dates`)

The Availability page is focused on planning a stay. It explains how guests choose preferred arrival and departure dates, how the PalmView team confirms availability and pricing, and how special requests or private villa arrangements can be handled. It includes a `Reserve Your Stay` CTA that links to the Contact page.

### Travel (`/travel`)

The Travel page presents destination cards with images, descriptions, locations, and package prices. Double-clicking a card opens the reservation modal with destination-specific context.

### Gallery (`/gallery`)

The Gallery page uses a masonry-style layout for travel and resort imagery. Images can be double-clicked to open a fullscreen overlay with caption and category details.

### Journal (`/journal`)

The Journal page displays editorial-style travel articles from the local `blogData` array. It uses large thumbnails, serif article titles, dates, read times, and excerpts.

### Contact (`/contact`)

The Contact page includes PalmView contact details and a controlled contact form. The form currently runs on the client only: it shows a thank-you alert and clears the inputs on submit.

### Support (`/support`)

The Support route uses the same generic content layout as the About page. It is present as a navigable support page, but it does not currently connect to a ticketing system or help desk backend.

### Login

Login appears in the navbar as a link to `/contact`. There is no separate authentication route or account system in the current codebase.

### Reserve

Reserve is a navbar button that opens the `ReservationForm` modal. The modal collects name, email, guest count, and date information visually, but it does not submit to a backend yet.

### Service Routes

The app also includes service-style routes:

- `/private-jets`
- `/villas`
- `/experiences`
- `/concierge`

Each route uses the shared `ServicePage` component with a large image hero, a description, feature cards, and an inquiry modal.

## Design Direction

PalmView is designed to feel like a quiet, high-end resort brand rather than a loud travel marketplace. The visual language leans on deep black backgrounds, soft white typography, warm gold accents, large tropical photography, and rounded containers that feel polished without becoming playful.

The typography pairs a classic serif for large headings with a clean sans-serif for interface text. Small mono labels are used sparingly for details like tags, prices, and metadata. Most sections have generous vertical spacing, so the pages feel calm and editorial instead of crowded.

The home page carries the most cinematic weight. The canvas sequence gives the first screen a film-like quality, while the pricing and bento sections settle into a more usable resort browsing experience. Across the rest of the app, the rounded hero cards, dark glass panels, and image-heavy layouts keep the PalmView identity consistent.

## Getting Started

This project uses npm. The repo includes a `package-lock.json`, so npm is the safest package manager to use.

### 1. Clone the repo

```bash
git clone https://github.com/Mthize/travel-agency-vite
cd travel-agency
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start the development server

```bash
npm run dev
```

Vite will print the local development URL in the terminal, usually `http://localhost:5173/`.

### 4. Build for production

```bash
npm run build
```

The production build is written to `dist/`.

### 5. Preview the production build

```bash
npm run preview
```

## Available Scripts

`npm run dev`  
Starts the Vite development server.

`npm run build`  
Runs TypeScript build checks with `tsc -b`, then creates a production Vite build.

`npm run preview`  
Serves the production build locally for previewing `dist/`.

`npm run lint`  
Runs ESLint across the project.

## Customization Notes

### Update page copy

Most route copy lives close to the route definitions or page components:

- Main route configuration: `src/App.tsx`
- Generic pages such as About, Dates, and Support: `src/components/GenericPage.tsx`
- Travel destination cards: `src/data/destinations.ts`
- Journal entries: `src/data/blogData.ts`
- Gallery content: `src/data/galleryData.ts`
- Bento cards: `src/data/travelData.ts`

### Update navigation

The navbar links are defined in `src/components/Header.tsx`. The Reserve modal is also triggered from this component.

### Update reservation wording

The main reservation modal is in `src/components/ReservationForm.tsx`. The Dates / Availability page content is passed into `GenericPage` from the `/dates` route in `src/App.tsx`.

### Update images

There are two types of imagery in the project:

- Remote image URLs in the data files and page props
- Local assets in `public/hero-frames/` and `public/videos/`

For the canvas hero, keep the file naming pattern consistent:

```text
public/hero-frames/ezgif-frame-001.png
public/hero-frames/ezgif-frame-002.png
...
public/hero-frames/ezgif-frame-900.png
```

If the number of hero frames changes, update `FRAME_COUNT` in `src/components/HeroCanvas.tsx`.

### Update colors and typography

Tailwind theme extensions are in `tailwind.config.ts`. Global styles, font imports, Lenis styles, and reusable component classes are in `src/index.css`.

### Update deployment settings

Netlify settings live in:

- `netlify.toml`
- `public/_redirects`

The project is configured as a static SPA with redirects back to `index.html`.

## Future Improvements

These are not implemented yet, but they would fit naturally with the current direction:

- Add a real booking calendar and availability API.
- Connect the reservation modal to a backend or booking platform.
- Add a confirmation flow for reservation requests.
- Replace the contact form alert with real form submission and validation feedback.
- Add CMS support for gallery images, destinations, pricing, and journal content.
- Optimize the 900-frame hero sequence for smaller downloads and faster first load.
- Add route-level SEO metadata and richer Open Graph content.
- Add image fallbacks for remote Unsplash URLs.
- Split larger JavaScript chunks with route-level code splitting.
- Refine motion timing and reduced-motion handling for accessibility.

## Closing Note

PalmView is built as a polished front-end resort concept: cinematic at the top, practical where it needs to be, and calm throughout. The project has a strong visual foundation already, and the next best step would be connecting the reservation pieces to real availability and booking data.
