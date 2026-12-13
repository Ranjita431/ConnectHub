# ConnectHub — Architecture and Technical Review

## 1. Client Component Boundaries

The following 45 files use `"use client"` because they require interactive state, event handlers, context, browser APIs, navigation hooks, animation, or client-side UI primitives.

### Application and dashboard

- `src/app/error.tsx` — Error reporting and interactive error recovery.
- `src/components/dashboard/activity-feed.tsx` — Feed, stories, posts, comments, and reactions.
- `src/components/dashboard/community-discovery.tsx` — Community context and membership actions.
- `src/components/dashboard/dashboard-home.tsx` — Interactive dashboard and demo-platform context.
- `src/components/dashboard/people-suggestions.tsx` — Connection suggestions and actions.
- `src/components/dev/design-system-showcase.tsx` — Interactive component demonstrations and theme controls.

### Feature components

- `src/components/features/communities/communities-page.tsx` — Search, filters, tabs, and state.
- `src/components/features/communities/community-detail.tsx` — Community interactions and forms.
- `src/components/features/connections/connections-page.tsx` — Connection tabs, search, and actions.
- `src/components/features/create/create-post-page.tsx` — Post creation, image selection, and previews.
- `src/components/features/explore/category/explore-category-page.tsx` — Browser storage, likes, and saves.
- `src/components/features/explore/explore-page.tsx` — Navigation, filtering, and persisted likes.
- `src/components/features/messages/messages-page.tsx` — Conversation state and message interactions.
- `src/components/features/moments/moments-page.tsx` — Media, comments, and moment interactions.
- `src/components/features/notifications/notifications-page.tsx` — Notification tabs and actions.
- `src/components/features/profile/profile-page.tsx` — Profile and connection interactions.
- `src/components/features/reels/reels-page.tsx` — Video playback and visibility observation.
- `src/components/features/search/search-page.tsx` — Search state, filtering, and navigation.
- `src/components/features/settings/settings-page.tsx` — Editable settings and preferences.

### Shared components

- `src/components/features/shared/community-card.tsx` — Interactive community membership.
- `src/components/features/shared/connection-action-button.tsx` — Connection state and actions.
- `src/components/features/shared/person-card.tsx` — Composes interactive connection controls.
- `src/components/features/shared/segmented-tabs.tsx` — Keyboard interaction and refs.

### Landing and layout

- `src/components/landing/landing-header.tsx` — Mobile menu state and keyboard dismissal.
- `src/components/landing/landing-hero.tsx` — Motion scroll hooks and reduced-motion support.
- `src/components/landing/landing-reveal.tsx` — Motion animations and reduced-motion support.
- `src/components/layout/app-header.tsx` — Interactive header and application context.
- `src/components/layout/app-search.tsx` — Search state, suggestions, and navigation.
- `src/components/layout/app-sidebar.tsx` — Active route and profile context.
- `src/components/layout/mobile-navigation.tsx` — Active route navigation.
- `src/components/layout/profile-menu.tsx` — Menu state and outside-click handling.
- `src/components/layout/theme-provider.tsx` — Client-side theme provider.
- `src/components/layout/theme-toggle.tsx` — Interactive theme switching.

### UI primitives

- `src/components/ui/accordion.tsx` — Radix interactive accordion.
- `src/components/ui/dialog.tsx` — Radix interactive dialog.
- `src/components/ui/dropdown-menu.tsx` — Radix interactive dropdown.
- `src/components/ui/select.tsx` — Radix interactive select.
- `src/components/ui/sonner.tsx` — Theme-aware toast renderer.
- `src/components/ui/switch.tsx` — Radix interactive switch.
- `src/components/ui/tabs.tsx` — Radix interactive tabs.
- `src/components/ui/tooltip.tsx` — Radix interactive tooltip.

### Authentication and state

- `src/features/auth/components/sign-in-form.tsx` — Form state, validation, and navigation.
- `src/features/auth/components/password-field.tsx` — Local state controls password visibility and accessible toggle behavior.
- `src/features/auth/components/sign-up-form.tsx` — Form state, validation, and navigation.
- `src/lib/demo-platform-state.tsx` — React context, reducer, and localStorage persistence.

A client boundary should remain where browser interaction or client-only hooks are required. Static rendering should be moved to Server Components where practical, keeping interactive controls in smaller client components.

## 2. Retained useEffect Hooks

There are 10 useEffect calls across 7 files. They synchronize React state with external systems or manage browser-side effects.

| File                                                 | Responsibility                        | Reason                                                                  |
| ---------------------------------------------------- | ------------------------------------- | ----------------------------------------------------------------------- |
| `src/app/error.tsx`                                  | Error reporting                       | Performs error-reporting side effects.                                  |
| `src/components/features/messages/messages-page.tsx` | Clear reply timeout                   | Prevents delayed callbacks after unmounting.                            |
| `src/components/features/messages/messages-page.tsx` | Mark conversation read                | Synchronizes read status with selection.                                |
| `src/components/features/reels/reels-page.tsx`       | Observe video visibility              | Uses IntersectionObserver to manage video visibility behavior.          |
| `src/components/landing/landing-header.tsx`          | Escape-key listener                   | Supports keyboard menu dismissal.                                       |
| `src/components/layout/connecthub-cursor.tsx`        | Detect pointer and motion preferences | Tracks pointer capability and reduced-motion preference.                |
| `src/components/layout/connecthub-cursor.tsx`        | Custom cursor lifecycle               | Manages pointer listeners, animation frames, cursor state, and cleanup. |
| `src/components/layout/profile-menu.tsx`             | Outside-click and Escape handling     | Synchronizes menu state with browser events.                            |
| `src/lib/demo-platform-state.tsx`                    | Restore demo state                    | Loads localStorage after mounting.                                      |
| `src/lib/demo-platform-state.tsx`                    | Persist demo state                    | Saves state after hydration.                                            |

## 3. Next Improvements

1. Reduce client-side JavaScript by moving static components to Server Components.
2. Strengthen domain boundaries between types, fixtures, and utilities.
3. Validate and version localStorage data.
4. Expand tests for messaging, notifications, community membership, and category interactions.
5. Improve accessibility, keyboard navigation, and focus management.
6. Replace simulated authentication and browser-only persistence with secure backend services.
7. Review dependency usage and security advisories.
8. Repeat responsive desktop and mobile QA after significant changes.

## 4. Verification Commands

```bash
npx prettier --check .
npm run lint
npm run typecheck
npm run test:run
npm run build

```

Use `npm run test:watch` during test development.

## 5. Continuous Integration

The workflow at `.github/workflows/ci.yml` runs dependency installation, linting, TypeScript validation, automated tests, and the production build on pushes and pull requests.

Local success does not prove that remote main is green. Verify the GitHub Actions result after integration.

## 6. Current Verification Status

- TypeScript validation passed with no errors.
- 12 test files and 66 tests passed in the latest test run.
- 45 Client Component files documented, including the shared PasswordField.
- Retained effects documented in this review.
- Remote main branch CI not yet verified.
