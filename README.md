# Next Firebase Demo

A demo project showcasing Firebase Authentication, Firestore, Realtime Database, Storage, and Google Maps API — all integrated in a Next.js application. The app lets authenticated users create location-tagged posts with images, chat in real time, and see the live GPS positions of all online users on an interactive map.

## Features

### Authentication
- Email/password sign-up and login via Firebase Authentication.
- ID tokens are exchanged for a server-managed `httpOnly` session cookie, enabling secure SSR auth checks.
- Route protection via Next.js Middleware — unauthenticated users are redirected away from `/dashboard`, authenticated users are redirected away from the login page.

### Posts
- Create, edit, and delete posts with a title, description, up to 5 images, and a geolocation tag.
- Images are uploaded to Firebase Storage with drag-and-drop support.
- Location is picked interactively and reverse-geocoded to a human-readable address.
- Posts are stored in Firestore and read server-side via React Server Components, with support for pagination and title search.

### Posts Map
- View all posts plotted as markers on a Google Map.
- Click a marker to see the post's image, title, description, address, author, and date.
- Toggle a heatmap overlay to visualise post density across the map.

### Real-Time Chat
- A global chat room backed by Firebase Realtime Database.
- Messages are ordered chronologically, grouped by date (Today / Yesterday / date), and the view auto-scrolls to the latest message.
- Sent messages appear on the right; received messages on the left.

### Live GPS Tracking
- The app continuously publishes your GPS coordinates to Firebase Realtime Database using the browser Geolocation API.
- Your presence node is automatically removed on disconnect (tab close, network drop) via Firebase's `onDisconnect()`.
- The GPS page shows all currently online users as map markers — a blue pin for yourself, red pins for others — with a name tooltip on click.

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 15 (App Router, React Server Components, Server Actions) |
| Language | TypeScript |
| Styling | Tailwind CSS v4, shadcn/ui |
| Auth | Firebase Authentication + `httpOnly` session cookie |
| Database | Firestore (posts, via Firebase Admin SDK) |
| Realtime Database | Firebase Realtime Database (chat, user presence/GPS) |
| Storage | Firebase Storage (post images) |
| Maps | Google Maps via `@vis.gl/react-google-maps` |
| Forms | React Hook Form + Zod |
| Image Upload | react-dropzone |
| Notifications | Sonner |

## Getting Started

### Prerequisites

- Node.js 18+
- A Firebase project with **Authentication**, **Firestore**, **Realtime Database**, and **Storage** enabled.
- A Google Maps API key with the Maps JavaScript API and Visualization library enabled.

### Environment Variables

Create a `.env.local` file in the project root with the following variables:

```env
# Firebase client-side config
NEXT_PUBLIC_FIREBASE_API_KEY=
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
NEXT_PUBLIC_FIREBASE_PROJECT_ID=
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
NEXT_PUBLIC_FIREBASE_APP_ID=
NEXT_PUBLIC_FIREBASE_DATABASE_URL=

# Firebase Admin SDK (server-side)
FIREBASE_PROJECT_ID=
FIREBASE_CLIENT_EMAIL=
FIREBASE_PRIVATE_KEY=

# Google Maps
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=
```

### Running the App

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
src/
├── actions/          # Next.js Server Actions (auth)
├── app/              # App Router pages and layouts
│   └── dashboard/
│       ├── chat/     # Real-time global chat
│       ├── gps/      # Live user GPS tracking map
│       └── map/      # Posts heatmap / marker map
├── components/       # Shared UI components (forms, map, uploader)
├── contexts/         # AuthContext (client-side auth state)
├── hooks/            # useActiveUsers, usePublishLocation
├── lib/
│   └── firebase/     # Firebase client & Admin SDK initialisation
├── schemas/          # Zod validation schemas
└── services/         # PostsService (Firestore), StorageService (Storage)
```
