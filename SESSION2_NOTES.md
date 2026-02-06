# Session 2 Notes: Supabase Integration

## Architecture Change

```
Session 1:  Browser → localStorage (on your machine)
Session 2:  Browser → Supabase REST API → Postgres database (in the cloud)
```

### What changed in code

| File | Change |
|---|---|
| `App.jsx` | Replaced all localStorage calls with Supabase queries |
| `WinList.jsx` | `win.date` → `win.created_at` (matching the DB column) |
| `supabaseClient.js` | New — creates the database connection |
| `.env` | New — stores credentials outside of code |

### The Supabase query pattern

Every Supabase call returns `{ data, error }` via destructuring. Coming from C#, this is similar to a tuple return — no exceptions thrown, you check `error` yourself.

```js
// C# mental model:
// var (data, error) = await db.Wins.Select();

const { data, error } = await supabase.from('wins').select('*')
```

## Key Learnings

### async/await in React — not on useEffect directly

In C#, you'd mark a method `async` and call it. In React, `useEffect` itself **cannot** be async. You define an async function inside it, then call it:

```js
// WRONG — useEffect can't be async
useEffect(async () => { ... })

// RIGHT — define async function inside, then call it
useEffect(() => {
  async function fetchData() { ... }
  fetchData()
}, [])
```

Why: useEffect expects either nothing or a cleanup function as its return value. An async function returns a Promise, which React can't use as cleanup.

### useState initializer

Session 1 used a function inside useState to load from localStorage on first render:
```js
useState(() => JSON.parse(localStorage.getItem('daily-wins')) || [])
```

Session 2 can't do this because Supabase calls are async (network request). So we start with an empty array and populate it in useEffect:
```js
const [wins, setWins] = useState([])  // empty until fetch completes
```

### Loading state

Because data fetching is async, there's a moment where `wins` is `[]` but not because there are no wins — the data just hasn't arrived yet. The `loading` flag distinguishes "still fetching" from "genuinely empty." Analogous to a C# `IsLoading` property on a ViewModel.

### Destructuring — JS pattern you'll see everywhere

```js
const { data, error } = await supabase.from('wins').select()
```

This is like C# deconstruction but used far more pervasively in JS/React. Props use it too:

```js
function WinForm({ onAddWin }) {  // destructures the props object
```

## What Worked Well

- Supabase's JS client reads almost like SQL — `.from('wins').select('*').order('created_at')`
- The UI code (WinForm, WinList) didn't need to change at all — only App.jsx changed
- Component separation paid off: swapping the data layer didn't touch the presentation layer

## Ready for Session 3: Deploy to Vercel

What's needed:
- Push code to a GitHub repository
- Connect the repo to Vercel
- Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` as Vercel environment variables
- Vercel auto-detects Vite and handles the build

Optional improvements to consider:
- Add user authentication (Supabase Auth) so wins are per-user
- Tighten the RLS policy from "allow all" to "allow authenticated user's own rows"
- Add a production build test locally with `npm run build && npm run preview`
