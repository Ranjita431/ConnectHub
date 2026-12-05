# ConnectHub — Product Foundation

## 1. Product Overview

**ConnectHub** is a frontend prototype of a social networking and interest-discovery platform. It provides an interface where people can discover others with shared interests, explore communities, build connections, and access social networking features.

The Week 1 goal was to establish the product foundation, design system, and responsive application shell. The current frontend prototype has since expanded to include local demonstrations of the main social features.

All feature data is fictional. Interactive demo state is managed on the client and stored in the browser's `localStorage` under the key `connecthub-demo-state`. This allows supported demo interactions to persist across page refreshes in the same browser. There is no backend, real authentication, server-side data storage, cross-device synchronization, or delivery of messages or notifications to other people.

## 2. Product Goals

- Provide a welcoming public landing page.
- Create clear sign-in and sign-up interfaces.
- Establish a consistent application layout and navigation.
- Provide dedicated pages for social networking features.
- Make the interface responsive across desktop, tablet, and mobile devices.
- Build reusable UI components and maintainable project architecture.

## 3. Target Users

- People who want to connect with others.
- Individuals interested in discovering communities.
- Users who want to explore people and shared interests.
- People looking for a simple, accessible social networking experience.

## 4. Core Application Areas

| Area           | Purpose                                                     |
| -------------- | ----------------------------------------------------------- |
| Landing        | Introduce ConnectHub and guide visitors                     |
| Authentication | Provide sign-in and sign-up interfaces                      |
| Home           | Show sample community activity, people, and spaces          |
| Explore        | Discover and filter sample people and communities           |
| Search         | Search the available demo content                           |
| Connections    | Preview connection requests and suggestions                 |
| Communities    | Discover spaces and join or leave locally                   |
| Create         | Create a local demo post                                    |
| Moments        | Browse photo-led story and moment previews                  |
| Reels          | Browse a short-form video feed with demo interactions       |
| Messages       | Preview conversations and add simulated local demo messages |
| Notifications  | Filter, read, and dismiss sample notifications              |
| Profile        | Show sample profiles and local connection actions           |
| Settings       | Edit the local demo profile and preferences                 |

## 5. Route Inventory

| Route                        | Page             | Access / Purpose |
| ---------------------------- | ---------------- | ---------------- |
| `/`                          | Landing          | Public           |
| `/sign-in`                   | Sign In          | Public           |
| `/sign-up`                   | Sign Up          | Public           |
| `/home`                      | Home             | Application      |
| `/explore`                   | Explore          | Application      |
| `/search`                    | Search           | Application      |
| `/connections`               | Connections      | Application      |
| `/communities`               | Communities      | Application      |
| `/communities/[communityId]` | Community detail | Application      |
| `/create`                    | Create post      | Application      |
| `/moments`                   | Moments          | Application      |
| `/reels`                     | Reels            | Application      |
| `/messages`                  | Messages         | Application      |
| `/notifications`             | Notifications    | Application      |
| `/profile/[userId]`          | Profile          | Application      |
| `/settings`                  | Settings         | Application      |

Additional application-level states:

- `loading.tsx` — loading UI
- `error.tsx` — error UI
- `not-found.tsx` — page not found UI

**Note:** Application routes are frontend prototypes. They do not enforce real authentication or authorization.

## 6. Primary User Journeys

### Journey 1: New Visitor

1. Visitor opens the landing page.
2. Visitor reads about ConnectHub.
3. Visitor selects Sign Up or Sign In.
4. Visitor reaches the corresponding authentication interface.

### Journey 2: Discover People and Communities

1. User opens the Home page.
2. User navigates to Explore or Search.
3. User searches or filters sample people and communities.
4. User joins a sample community or sends a local connection request.
5. User can revisit the result in Communities or Connections.

### Journey 3: Access Social Features

1. User navigates using the application navigation.
2. User creates a demo post or explores the sample activity feed.
3. User browses Moments and Reels.
4. User opens a sample conversation and can add a simulated local message.
5. User reads or dismisses sample notifications.
6. User visits sample profiles and updates their own demo profile.
7. User changes local notification and visibility preferences.

Supported demo interactions are stored in browser `localStorage` and can persist across page refreshes in the same browser. They are not synchronized with a server or other users.

### Journey 4: Mobile Navigation

1. Visitor or user opens ConnectHub on a mobile device.
2. The interface adapts to the smaller screen.
3. Navigation is accessible through the mobile navigation layout.
4. User can access the available application pages without horizontal scrolling.

## 7. Week 1 Scope

### Original Week 1 Foundation

- Public landing page.
- Sign-in and sign-up page layouts.
- Application routes.
- Design tokens and reusable UI primitives.
- Responsive desktop and mobile navigation.
- Project documentation and Git workflow.
- Linting, TypeScript, and build validation.

### Current Prototype Limitations

- Backend or database integration.
- Real authentication or password storage.
- Google OAuth integration.
- Server-backed feed or community data.
- Real-time or externally delivered messaging.
- Email or production notifications.
- Authorization and enforced profile privacy.
- Real user data or private contact information.
- Precise user location tracking.
- Cross-device synchronization of demo state.

## 8. Current Frontend Outcome

A responsive frontend prototype with the required routes, reusable components, local feature demonstrations, documented design tokens, consistent navigation, and browser-local demo persistence. The project provides a foundation for future backend integration while keeping the current prototype independent of server-side services.
