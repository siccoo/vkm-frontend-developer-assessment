# VKM Student Management Dashboard

A responsive Student Management Dashboard built for the Viable Knowledge Masters (VKM) Frontend Developer practical assessment.

## Setup

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Technologies

- Next.js 16 / React 19
- TypeScript
- Tailwind CSS 4
- Axios
- MSW (Mock Service Worker)
- Lucide React

## Implementation

The app uses a small route-oriented component structure with API access isolated in `src/lib/api.ts`. The supplied API contract is represented by MSW handlers under `src/mocks/` and all UI data is fetched asynchronously rather than hardcoded into page components.

The selected class is represented in the URL (`/classes/:classId`) and student details use a dedicated dynamic URL (`/students/:studentId`), so student pages can be opened directly. Class search is passed to the API as the `search` query parameter, matching the server-side search requirement.

Enrollment and removal use the provided POST/DELETE API endpoints. Mutating actions expose loading/disabled states, success/error feedback, duplicate enrollment errors are surfaced, and removal requires confirmation.

## Completed Features

- Dashboard totals and available classes
- Class listing and class overview
- Server-side student search by name or ID
- Student details page with direct URL support
- Enroll existing students
- Duplicate enrollment handling
- Remove students with confirmation
- Responsive desktop/mobile navigation
- Loading, error, empty, disabled and success states
- Accessible labels and dialog semantics where practical
- TypeScript types and reusable UI components

## Limitations

Pagination was intentionally not implemented because it is optional and the supplied mock dataset is small.

## Further Improvements

With additional development time I would add automated component/E2E tests, keyboard focus trapping for dialogs, URL-persisted search state, pagination for larger datasets, and a richer API caching layer such as TanStack Query.
