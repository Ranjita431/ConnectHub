# ConnectHub

A responsive frontend prototype for a social networking and interest-discovery platform. ConnectHub helps people discover shared interests, explore communities, and build meaningful connections.

The project is built with Next.js, TypeScript, and Tailwind CSS. It includes interactive frontend demonstrations using fictional sample data and browser-local state.

## Project Overview

ConnectHub is being developed as part of a frontend engineering assignment.

The frontend includes:

- A public landing page and demo sign-in/sign-up interfaces
- Responsive application navigation and route coverage
- Interactive demonstrations of social networking features
- Reusable UI, layout, feedback, and feature components
- Documented design tokens and desktop/mobile wireframes
- Accessibility and frontend quality checks

## Technology Stack

| Technology         | Purpose                         |
| ------------------ | ------------------------------- |
| Next.js App Router | React framework and routing     |
| TypeScript         | Type-safe development           |
| Tailwind CSS       | Styling and responsive design   |
| shadcn/ui          | Reusable UI components          |
| Radix UI           | Accessible component primitives |
| Lucide React       | Icons                           |
| ESLint             | Code quality and linting        |
| Prettier           | Code formatting                 |
| Git and GitHub     | Version control                 |

## Dependencies and Why

### Runtime dependencies

| Package                    | Why it is used                                                    |
| -------------------------- | ----------------------------------------------------------------- |
| `next`                     | Provides the application framework, App Router, and rendering.    |
| `react`                    | Provides component-based UI development.                          |
| `react-dom`                | Renders React components in the browser.                          |
| `@hookform/resolvers`      | Connects React Hook Form with schema validation.                  |
| `react-hook-form`          | Manages form state, validation, and submission.                   |
| `zod`                      | Defines and validates typed data schemas and form inputs.         |
| `radix-ui`                 | Supplies accessible UI primitives used by the component wrappers. |
| `@base-ui/react`           | Installed but currently not imported in the application source.   |
| `class-variance-authority` | Defines reusable component style variants.                        |
| `clsx`                     | Builds conditional CSS class strings.                             |
| `tailwind-merge`           | Resolves conflicting Tailwind CSS utility classes.                |
| `lucide-react`             | Supplies icons used throughout the interface.                     |
| `motion`                   | Provides animations and motion effects.                           |
| `next-themes`              | Manages light and dark theme state.                               |
| `sonner`                   | Displays toast notifications.                                     |
| `tw-animate-css`           | Provides CSS animation utility classes.                           |
| `shadcn`                   | Provides the CLI for adding and managing UI components.           |

Radix UI is the current primitive library used by the UI wrappers. Base UI is installed but has no current source imports, so it should be reviewed before a future dependency cleanup.

### Development dependencies

| Package                       | Why it is used                                                    |
| ----------------------------- | ----------------------------------------------------------------- |
| `typescript`                  | Performs static type checking.                                    |
| `@types/node`                 | Provides Node.js type definitions.                                |
| `@types/react`                | Provides React type definitions.                                  |
| `@types/react-dom`            | Provides React DOM type definitions.                              |
| `eslint`                      | Checks code quality and identifies common errors.                 |
| `eslint-config-next`          | Applies Next.js-specific ESLint rules.                            |
| `prettier`                    | Formats source code and documentation.                            |
| `prettier-plugin-tailwindcss` | Sorts Tailwind CSS classes during formatting.                     |
| `tailwindcss`                 | Provides utility-first styling.                                   |
| `@tailwindcss/turbopack`      | Integrates Tailwind CSS with the Turbopack development toolchain. |
| `vitest`                      | Runs unit and component tests.                                    |
| `jsdom`                       | Provides a browser-like DOM environment for tests.                |
| `@testing-library/react`      | Tests React components through user-visible behavior.             |
| `@testing-library/jest-dom`   | Adds DOM-specific assertions to tests.                            |
| `@testing-library/user-event` | Simulates realistic user interactions in tests.                   |

## Getting Started

### Prerequisites

- Node.js
- npm
- Git

### Installation

Clone the repository:

```bash
git clone https://github.com/Ranjita431/ConnectHub.git
```

Navigate into the project:

```bash
cd ConnectHub
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

## Application Routes

| Route                        | Description                          |
| ---------------------------- | ------------------------------------ |
| `/`                          | Public landing page                  |
| `/sign-in`                   | Demo sign-in interface               |
| `/sign-up`                   | Demo sign-up interface               |
| `/home`                      | Home dashboard and activity feed     |
| `/explore`                   | Discover people and communities      |
| `/search`                    | Search interface                     |
| `/connections`               | Connections and requests             |
| `/communities`               | Community discovery and membership   |
| `/communities/[communityId]` | Community detail page                |
| `/create`                    | Create a demo post                   |
| `/moments`                   | Photo-led moments and story previews |
| `/reels`                     | Short-form video feed                |
| `/messages`                  | Simulated conversation interface     |
| `/notifications`             | Demo notifications                   |
| `/profile/[userId]`          | User profile                         |
| `/settings`                  | Profile and preference settings      |

## Project Structure

```text
connecthub-frontend/
|-- docs/
|   |-- submission-assets/
|   |   |-- screenshots/
|   |   `-- wireframes/
|   |-- design-system.md
|   |-- product-foundation.md
|   |-- submission-checklist.md
|   `-- wireframes.md
|-- public/
|   `-- videos/
|-- src/
|   |-- app/
|   |   |-- (app)/
|   |   |-- (auth)/
|   |   |-- globals.css
|   |   |-- layout.tsx
|   |   `-- page.tsx
|   |-- components/
|   |   |-- dashboard/
|   |   |-- features/
|   |   |-- feedback/
|   |   |-- landing/
|   |   |-- layout/
|   |   `-- ui/
|   `-- lib/
|-- README.md
`-- package.json
```

## Screenshots

### Landing Page

**Desktop**

![ConnectHub Landing Page - Desktop](docs/submission-assets/screenshots/landing-page-desktop.png)

**Mobile**

![ConnectHub Landing Page - Mobile](docs/submission-assets/screenshots/landing-page-mobile.png)

### Logged-in Home

**Desktop**

![ConnectHub Logged-in Home - Desktop](docs/submission-assets/screenshots/app-shell-desktop.png)

**Mobile**

![ConnectHub Logged-in Home - Mobile](docs/submission-assets/screenshots/app-shell-mobile.png)

## Wireframes

The wireframe deliverable includes desktop and mobile layouts for the landing page, home, explore, and profile experiences.

The editable SVG is provided as the wireframe source. A native Figma `.fig` file is not included.

[View the ConnectHub wireframes](docs/submission-assets/wireframes/connecthub-wireframes.svg).

## Documentation

Project planning and design documents are available in the `docs/` directory:

- `product-foundation.md` - product overview, goals, routes, and user journeys.
- `design-system.md` - design tokens, typography, spacing, and accessibility guidelines.
- `wireframes.md` - desktop and mobile layout plans.
- `submission-checklist.md` - Week 1 submission deliverables and quality checks.

## State and Persistence

ConnectHub is a frontend-only prototype. Interactive demo state is managed on the client and stored in the browser's `localStorage` under the key `connecthub-demo-state`.

Demo interactions can persist across page refreshes in the same browser when local storage is available. This is browser-local persistence only; data is not stored on a backend, synchronized across devices, or shared with other users.

If browser storage is unavailable or contains invalid data, the application falls back to its initial in-memory demo state.

## Quality Checks

Run these commands before submitting changes:

```bash
npx prettier --check .
npm run lint
npx tsc --noEmit
npm run build
```

## Testing

ConnectHub uses Vitest with jsdom and React Testing Library for automated component and interaction testing.

Run tests in watch mode:

```bash
npm test
```

Run tests once:

```bash
npm run test:run
```

The test environment is configured in `vitest.config.ts`, with shared test setup in `src/test/setup.ts`.

## Continuous Integration

GitHub Actions runs automated checks on pushes and pull requests.

The CI workflow (`.github/workflows/ci.yml`) performs:

- Dependency installation using `npm ci`
- ESLint checks
- TypeScript checks
- Vitest test execution
- Production build verification

## Current Scope and Limitations

This is a frontend-only prototype.

The prototype does not include:

- Backend or database integration
- Real authentication or password storage
- OAuth integration
- Server-backed feed or community data
- Real-time or externally delivered messaging
- Email delivery or production notifications
- Production authorization or enforced privacy
- Cross-device synchronization

All people, posts, communities, and activity are fictional sample data. Browser-local demo state is not shared with other users.

## Development

The current working branch is `week1-foundation`, which tracks `origin/week1-foundation`.

The branch history includes merged pull requests, including PR #4 for the landing-page redesign. Refer to the GitHub repository for the latest branch and pull request history:

https://github.com/Ranjita431/ConnectHub

## License

This project is currently an academic development prototype.
