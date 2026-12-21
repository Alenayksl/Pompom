# Pompom

Pompom is a calm, garden-inspired productivity workspace. It combines a Pomodoro timer with a growing flower, personal notes, and a task list so focused work has a visible sense of progress.

## Application Preview

The application workspace:

![Pompom workspace preview](public/screenshots/pompom-workspace.png)

## Flower Growth Stages

Each completed focus session helps the hand-drawn pomodoro flower grow through these stages:

<p align="center">
   <img src="public/flowers/Pomodoro0.png" alt="Pomodoro flower stage 0" width="120" />
   <img src="public/flowers/Pomodoro1.png" alt="Pomodoro flower stage 1" width="120" />
   <img src="public/flowers/Pomodoro2.png" alt="Pomodoro flower stage 2" width="120" />
   <img src="public/flowers/Pomodoro3.png" alt="Pomodoro flower stage 3" width="120" />
   <img src="public/flowers/Pomodoro4.png" alt="Pomodoro flower stage 4" width="120" />
   <img src="public/flowers/Pomodoro5.png" alt="Pomodoro flower stage 5" width="120" />
   <img src="public/flowers/Pomodoro6.png" alt="Pomodoro flower stage 6" width="120" />
</p>

## Features

- Email and password authentication with Supabase
- Pomodoro focus timer with short and long breaks
- Flower growth progress linked to completed focus sessions
- Personal notes stored per user
- Task list with completion tracking
- Google Calendar connection showing the next 7 days of events (read-only)
- Account sign-out and account deletion
- Row Level Security policies for user-owned data

## About the Google Calendar Connection

Pompom is a student and portfolio project, so its Google OAuth app runs in Google's **testing mode** and has not gone through Google's verification process. Only Google accounts that have been added as test users can connect their calendar. Other accounts see an **"Access blocked"** error from Google.

If you would like to try the Calendar connection, open an issue in this repository and ask to be added as a test user.

- Pompom requests only the `calendar.readonly` scope. It can read your upcoming events but cannot create, change, or delete anything.
- The access token stays in your browser session and is never stored on a server.
- You can remove Pompom's access at any time from your [Google Account permissions](https://myaccount.google.com/permissions).
- Connecting Google Calendar is optional. The timer, notes, and tasks work without it.

## Tech Stack

- [Next.js](https://nextjs.org/) 16 with the App Router
- React 19 and TypeScript
- [Supabase](https://supabase.com/) for authentication and PostgreSQL data
- Tailwind CSS 4

## Requirements

- Node.js 20 or newer
- A Supabase project

## Local Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create a `.env.local` file in the project root:

   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
   SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
   NEXT_PUBLIC_GOOGLE_CLIENT_ID=your-google-oauth-client-id.apps.googleusercontent.com
   ```

   `SUPABASE_SERVICE_ROLE_KEY` is used only by the server-side account deletion endpoint. Never expose it to the browser or commit it to source control.

   `NEXT_PUBLIC_GOOGLE_CLIENT_ID` is optional and enables the Calendar card. In [Google Cloud Console](https://console.cloud.google.com/), enable the Google Calendar API, configure the OAuth consent screen, and create an OAuth client ID of type *Web application* with your site origins (for example `http://localhost:3000`) under *Authorized JavaScript origins*. Pompom requests only the `calendar.readonly` scope, and the access token stays in the browser session.

3. In the Supabase SQL Editor, run the scripts in this order:
   - `supabase/notes_tasks.sql`
   - `supabase/plants.sql`

   These scripts create the application tables and enable Row Level Security so users can access only their own records.

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000).

## Available Scripts

```bash
npm run dev      # Start the development server
npm run build    # Create a production build
npm run start    # Start the production server
npm run lint     # Run ESLint
```

## Project Structure

```text
src/
  app/              Next.js routes, layouts, login, and API endpoints
  components/       Workspace UI and productivity components
  context/          Client state for flowers, notes, panels, and tasks
  lib/supabase/     Browser/server Supabase clients and data helpers
  types/            Shared TypeScript types
public/flowers/     Flower growth-stage images
supabase/            Database schema and Row Level Security policies
```

## Deployment

The app can be deployed to Vercel or another Next.js-compatible hosting provider. Configure the same environment variables from `.env.local` in the hosting provider's project settings, then deploy with:

```bash
npm run build
npm run start
```
