# Daily Win Logger

A personal web app for recording one daily win. Built as a learning project to understand React, Vite, and Supabase.

## Tech Stack

- **React 19** - UI framework (components, state management)
- **Vite 7** - Dev server and build tool (fast hot reload)
- **Supabase** - Cloud Postgres database with REST API
- **CSS** - Plain CSS, no frameworks

## Project Structure

```
src/
  main.jsx              Entry point, mounts React into index.html
  App.jsx               Main component: state, data fetching, layout
  App.css               Component styles (form, list, cards)
  index.css             Global styles (body, fonts, background)
  supabaseClient.js     Supabase connection setup
  components/
    WinForm.jsx          Text input + Save button
    WinList.jsx          Renders the list of saved wins
```

## Running Locally

```bash
# Install dependencies
npm install

# Create .env file with your Supabase credentials (see below)

# Start dev server
npm run dev

# Open http://localhost:5173
```

## Environment Variables

Create a `.env` file in the project root:

```
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

Get these from: Supabase Dashboard > Settings > API.

The `VITE_` prefix is required. Vite only exposes env vars with this prefix to the browser.

## Supabase Table Schema

```sql
create table wins (
  id bigint generated always as identity primary key,
  text text not null,
  created_at timestamptz default now()
);

alter table wins enable row level security;

create policy "Allow all access"
  on wins for all
  using (true)
  with check (true);
```

## Build History

### Session 1: Core App
- Scaffolded React + Vite project
- Built three components: App, WinForm, WinList
- Used localStorage for persistence
- Styled with warm/motivational theme

### Session 2: Cloud Database
- Replaced localStorage with Supabase
- Added async data fetching on load
- Added loading state while fetching
- Created `.env` for credential management
