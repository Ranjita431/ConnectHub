# ConnectHub — Week 1 Submission

## 1. Project

- Repository: https://github.com/Ranjita431/ConnectHub
- Current working branch: `week1-foundation`
- Base branch: `week1-foundation`
- Framework: Next.js App Router
- Language: TypeScript
- Styling: Tailwind CSS
- UI components: shadcn/ui with Base UI
- Icons: Lucide React

## 2. Completed Deliverables

- Public landing page
- Demo sign-in and sign-up pages
- Responsive application shell
- Desktop sidebar and header
- Mobile navigation
- Application routes and community detail route
- Local demo experiences for Home, Explore, Search, Create, Moments, Reels, Connections, Communities, Messages, Notifications, Profiles, and Settings
- Reusable UI components
- Loading, error, and not-found states
- Fictional sample identities and content
- Browser-local demo state persistence

## 3. Documentation

- `README.md` — project overview, setup instructions, scripts, routes, structure, and limitations
- `docs/product-foundation.md` — product overview, goals, routes, and user journeys
- `docs/design-system.md` — design tokens and component guidelines
- `docs/wireframes.md` — desktop and mobile wireframe documentation

## 4. Design Deliverables

- Landing page wireframes
- Home feed wireframes
- Explore wireframes
- Profile wireframes
- Desktop and mobile screenshots of the landing page and logged-in home
- Editable SVG wireframe source (Figma-equivalent; no native `.fig` file)

## 5. Quality Checks

Verify these checks before final submission:

- [ ] Prettier check
- [ ] ESLint
- [ ] TypeScript
- [ ] Production build
- [ ] Review desktop and mobile screenshots
- [ ] Review Git status and final documentation

## 6. Week 1 Limitations

ConnectHub is a frontend-only prototype. Authentication is demonstrative and does not use a production authentication service.

Supported demo interactions are stored in browser `localStorage` under the key `connecthub-demo-state`. This allows supported state to persist across refreshes in the same browser where storage is available.

There is no backend, server-side persistence, cross-device synchronization, real-time messaging, email delivery, or enforced production privacy.

## 7. Submission Status

- Current working branch: `week1-foundation`
- Latest merged landing-page redesign: PR #4
- Screenshots: stored in `docs/submission-assets/screenshots/` (verify that the images reflect the current UI)
- Wireframes: stored in `docs/submission-assets/wireframes/`
- Final quality checks: pending verification

## 8. Next Steps

Continue with the next development tasks and integrate backend services and real authentication in a later development phase.
