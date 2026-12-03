# SwapShelf — Campus Book Exchange Platform

> **Your Next Favorite Book Is Already on Campus.**

![React](https://img.shields.io/badge/React-19-012D1D?style=flat-square&logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-Strict-1B4332?style=flat-square&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-954A00?style=flat-square&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-27586B?style=flat-square&logo=tailwindcss&logoColor=white)
![License: MIT](https://img.shields.io/badge/License-MIT-1B6B45?style=flat-square)

---

## 1. Introduction

**SwapShelf** is a responsive campus textbook and book exchange web application designed for college students to discover, list, save, and exchange academic books directly with peers on their campus. Built with React, TypeScript, Tailwind CSS, React Hook Form, Zod, and browser `localStorage`, SwapShelf provides complete client-side CRUD workflows with zero backend setup required.

---

## 2. Problem Statement

University textbooks are expensive and often used for only a single semester. Meanwhile, fellow students on the exact same campus frequently need those very editions for the upcoming term. Existing general classifieds are cluttered, lack academic metadata (edition, ISBN, condition, campus meetup spot), and fail to reflect real-time campus availability.

---

## 3. Project Objectives

- Provide a calm, editorial, campus-focused marketplace for peer-to-peer textbook discovery and exchange.
- Implement complete **Create, Read, Update, and Delete (CRUD)** listing management with persistent browser storage.
- Support multi-criteria search, filtering, sorting, and grid/list browsing across core university subjects.
- Offer an intuitive favorites system, exchange status tracker (`Available`, `Reserved`, `Exchanged`, `Sold`), student profile management, and customizable workspace settings.
- Keep installation and local demonstration effortless with zero external API keys or paid services.

---

## 4. Key Features

- **Student Dashboard**: Live marketplace KPIs calculated from actual application state (total listed, available, reserved, exchanged), popular subject shortcuts, recently added books, recommended reads, and recently viewed items.
- **Explore Books Marketplace**: Real-time search by title, author, subject, or ISBN; filters by category, price range, condition, and availability; sorting by newest, lowest price, highest price, or popularity; Grid/List toggle; empty state recovery.
- **Book Details View**: Full cover display, savings calculation against original retail price, condition, ISBN, campus meetup location, verified seller card, favorites toggle, and a `mailto:` email draft trigger (automatically disabled when a listing is unavailable).
- **Add & Edit Book Listings**: Form powered by React Hook Form + Zod validation with live card preview, URL input or local cover image upload (up to 5 MB), subject cover presets, and instant persistence.
- **My Listings Management**: Inline availability status updates (`Available`, `Reserved`, `Exchanged`, `Sold`), full edit flow, and accessible confirmation modal before deletion.
- **Favorites Collection**: Persistent bookmarking with instant navbar count badge updates and empty state view.
- **My Exchanges Tracker**: Filterable status tabs (`All`, `Available`, `Reserved`, `Exchanged`, `Sold`) with inline status switching.
- **Student Profile & Settings**: Editable student bio/academic details, Light/Dark theme switcher, compact grid density toggle, notification preferences, local storage footprint indicator, and demo data reset with confirmation dialog.

---

## 5. Technology Stack

| Layer | Technology | Purpose |
| :--- | :--- | :--- |
| **UI Library** | React 19 | Component-driven UI rendering |
| **Build Tool** | Vite | Fast local dev server and optimized production bundling |
| **Language** | TypeScript | End-to-end static type safety |
| **Styling** | Tailwind CSS v4 | Utility-first design tokens, responsive grids, dark mode |
| **Routing** | React Router DOM | Client-side navigation across all marketplace views |
| **Icons** | Lucide React | Crisp, consistent UI iconography |
| **Forms & Validation** | React Hook Form + Zod | Schema-based form validation and error messaging |
| **Date Formatting** | date-fns | Clean, consistent listing date formatting |
| **Persistence** | Browser `localStorage` | Persistent client-side storage across page reloads |

---

## 6. Screenshots

> Place your captured application screenshots inside a `screenshots/` folder at the repository root using the filenames below before publishing to GitHub:

- `screenshots/dashboard.png` — Home Dashboard with live KPI stats, categories, and recently added books
- `screenshots/explore-books.png` — Explore Books marketplace with search, filters, and grid/list toggle
- `screenshots/book-details.png` — Book Details page with savings, seller card, and email draft action
- `screenshots/add-book.png` — Add Book Listing form with Zod validation and live card preview
- `screenshots/my-listings.png` — My Listings management view with status selector and delete confirmation
- `screenshots/favorites.png` — Saved Favorites collection and empty state

---

## 7. Application Workflow

1. **Discover**: Students land on the **Dashboard** to view live campus availability metrics, browse popular subjects, or search directly from the top bar.
2. **Filter & Inspect**: In **Explore Books**, students combine search terms with category, price, condition, and availability filters, then open **Book Details** to review edition, ISBN, and meetup location.
3. **Connect**: If a listing is `Available`, clicking **Contact Seller** drafts an email via `mailto:` addressed to the seller's campus email.
4. **List & Manage**: Students publish textbooks via **Add a Book**, update availability or edit metadata in **My Listings**, and track swap progress in **My Exchanges**.

---

## 8. Project Architecture

SwapShelf uses a layered client-side architecture:

- **Presentation Layer (`src/pages/`, `src/components/`)**: Stateless UI primitives (`ui/`, `common/`), feature modules (`dashboard/`, `books/`, `forms/`, `profile/`), and route pages.
- **State & Context Layer (`src/context/SwapShelfContext.tsx`, `src/hooks/useSwapShelf.ts`)**: Centralized reactive store providing CRUD operations, favorites, notifications, toasts, profile, and settings.
- **Data Service Layer (`src/services/bookService.ts`, `src/services/storageService.ts`)**: Encapsulates all `localStorage` reads/writes, seed initialization, and demo data reset logic.
- **Validation & Utilities (`src/utils/validation.ts`, `src/utils/formatters.ts`, `src/utils/seedData.ts`)**: Zod schemas, currency/date helpers, and initial 14-book campus catalog.

---

## 9. Folder Structure

```text
swapshelf/
├── public/
│   └── images/
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── books/
│   │   │   ├── BookCard.tsx
│   │   │   └── BookFilters.tsx
│   │   ├── common/
│   │   │   ├── BookCover.tsx
│   │   │   ├── ConfirmModal.tsx
│   │   │   ├── EmptyState.tsx
│   │   │   ├── StatusBadge.tsx
│   │   │   └── ToastContainer.tsx
│   │   ├── dashboard/
│   │   │   ├── CategoryGrid.tsx
│   │   │   └── StatCard.tsx
│   │   ├── forms/
│   │   │   └── BookForm.tsx
│   │   ├── layout/
│   │   │   ├── AppLayout.tsx
│   │   │   ├── MobileNav.tsx
│   │   │   ├── Sidebar.tsx
│   │   │   └── TopHeader.tsx
│   │   ├── profile/
│   │   │   └── ProfileEditModal.tsx
│   │   └── ui/
│   │       ├── Badge.tsx
│   │       ├── Button.tsx
│   │       └── Skeleton.tsx
│   ├── context/
│   │   └── SwapShelfContext.tsx
│   ├── hooks/
│   │   └── useSwapShelf.ts
│   ├── pages/
│   │   ├── AddBook.tsx
│   │   ├── BookDetails.tsx
│   │   ├── Dashboard.tsx
│   │   ├── ExploreBooks.tsx
│   │   ├── Favorites.tsx
│   │   ├── MyExchanges.tsx
│   │   ├── MyListings.tsx
│   │   ├── NotFound.tsx
│   │   ├── Profile.tsx
│   │   └── Settings.tsx
│   ├── services/
│   │   ├── bookService.ts
│   │   └── storageService.ts
│   ├── types/
│   │   └── index.ts
│   ├── utils/
│   │   ├── formatters.ts
│   │   ├── seedData.ts
│   │   └── validation.ts
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── .env.example
├── .gitignore
├── CONTRIBUTING.md
├── index.html
├── LICENSE
├── package.json
├── README.md
├── tsconfig.json
└── vite.config.ts
```

---

## 10. CRUD Functionality & LocalStorage Persistence

- **Create**: `AddBook.tsx` + `BookForm.tsx` validate inputs with Zod, generate a unique ID (`bk-<slug>-<random>`), prepend the listing to `swapshelf_v2_books`, and redirect to `/my-listings`.
- **Read**: `bookService.loadBooks()` hydrates state from `localStorage` on boot (falling back to the 14-book seed catalog on first launch).
- **Update**: Students can edit any listing's full metadata via `/edit-book/:id` or change its availability (`Available`, `Reserved`, `Exchanged`, `Sold`) directly from **My Listings** or **My Exchanges**.
- **Delete**: Clicking **Delete** opens `ConfirmModal`; confirming removes the book from `swapshelf_v2_books`, `swapshelf_v2_favorites`, and `swapshelf_v2_recently_viewed`.
- **Storage Keys**:
  - `swapshelf_v2_books`
  - `swapshelf_v2_favorites`
  - `swapshelf_v2_recently_viewed`
  - `swapshelf_v2_profile`
  - `swapshelf_v2_settings`
  - `swapshelf_v2_notifications`

---

## 11. Prerequisites & Installation

### Prerequisites

- **Node.js** `>= 18.0.0`
- **npm** `>= 9.0.0`

### Installation

```bash
# 1. Clone or extract the project
cd swapshelf

# 2. Install dependencies
npm install
```

### Run Locally

```bash
npm run dev
```

Open `http://localhost:3000` in your browser.

### Type Check & Production Build

```bash
# Run TypeScript check
npm run lint

# Build production bundle into dist/
npm run build

# Preview production bundle locally
npm run preview
```

---

## 12. GitHub Upload Instructions

```bash
git init
git add .
git commit -m "feat: initial SwapShelf campus book exchange application"
git branch -M main
git remote add origin https://github.com/<your-username>/swapshelf.git
git push -u origin main
```

---

## 13. Deployment Instructions

Because SwapShelf is a static React + Vite SPA with `localStorage` persistence, it deploys cleanly to any static host:

- **Vercel**: Import the GitHub repo, set Build Command to `npm run build` and Output Directory to `dist`. Add a rewrite rule (`/* -> /index.html`) for client-side React Router routes.
- **Netlify**: Connect the GitHub repo, set Build Command to `npm run build` and Publish Directory to `dist`, and include a `_redirects` rule `/* /index.html 200`.

---

## 14. Limitations

- Data is stored locally in the user's browser (`localStorage`), so listings are not shared across separate devices or users.
- SwapShelf is a campus listing and discovery platform—no real monetary transactions or payment processing occur inside the app.

---

## 15. Future Enhancements

- Campus `.edu` authentication and multi-user cloud database sync.
- In-app real-time messaging between buyers and sellers.
- ISBN barcode scanner for instant textbook metadata autofill.

---

## 16. Contribution & License

Contributions are welcome! Please read [CONTRIBUTING.md](./CONTRIBUTING.md) before submitting a pull request.

This project is licensed under the **MIT License** — see [LICENSE](./LICENSE) for details.
