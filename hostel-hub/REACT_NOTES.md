# React concepts: where they are used in Hostel Hub

No separate demo page. Each concept is used in the real pages. Backend is untouched.

| Topic | Where to show it |
|---|---|
| **Components & Props** | `components/ui.jsx` -> `StatCard({label, value})`, used in `pages/Home.jsx`. Also `Hero`, `PageHead`, `Badge`, `Modal`. In `Layout.jsx`: `<Sidebar open={open} />`. |
| **Virtual DOM** | (theory) every `key={...}` in a `.map()` list helps React match old and new Virtual DOM items. Type in the Complaints form: only the changed input/counter updates. |
| **useState** | `Complaints.jsx` (`form`, `filter`), `Visitors.jsx` (`form`), `Layout.jsx` (`open`), `Login.jsx`, `Mess.jsx` (`cart`) |
| **useEffect (callback + [array])** | `Layout.jsx` -> `[pathname]` (page title changes on every page), `Home.jsx` -> `[]` (fetch quote once), `Students.jsx` -> `[q]` (search delay + cleanup), `Laundry.jsx` -> `[reload]` (timer + cleanup), `ui.jsx` Modal (Esc key + cleanup), `AuthContext.jsx` -> `[]` |
| **useContext + Context API** | `AuthContext.jsx` (`useAuth()` in every page), `Toast.jsx` (`useToast()`), `ThemeContext.jsx` (`useTheme()` in `Profile.jsx`, App colour card) |
| **Forms, input & events** | `Complaints.jsx` and `Visitors.jsx` = controlled inputs (`value` + `onChange`, `e.preventDefault()` on submit, live character counter / phone validation). `Students.jsx` search and `Mess.jsx` PayModal are controlled too. |
| **Synthetic Base Event** | `Complaints.jsx` -> `handleChange`: it prints `e.constructor.name` (= `SyntheticBaseEvent`), `e.type`, `e.target.name` and the real browser event `e.nativeEvent` in the browser console (F12). |
| **Prop drilling** | Explained in the comment in `Layout.jsx` (BEFORE): `user` was passed Layout -> Sidebar -> SidebarFooter -> UserBadge, but only UserBadge needed it. |
| **Fix = Context API** | `Layout.jsx` (AFTER): `Sidebar`, `SidebarFooter`, `UserBadge` get no `user` prop, each calls `useAuth()` itself. Same in all pages. |

## Files changed (client only)
NEW `ThemeContext.jsx`. EDITED `main.jsx` (ThemeProvider), `Layout.jsx`, `ui.jsx` (StatCard), `Home.jsx`, `Complaints.jsx`, `Visitors.jsx`, `Profile.jsx`.

## Viva one-liners
- **Virtual DOM**: in-memory copy of the UI; React diffs old vs new and updates only the changed real DOM.
- **useEffect(callback, [array])**: no array = every render, `[]` = once, `[x]` = when x changes; a returned function is cleanup.
- **Controlled input**: `value={state}` + `onChange` updates the state.
- **Synthetic event**: React's wrapper over the browser event (`SyntheticBaseEvent`); real event = `e.nativeEvent`.
- **Prop drilling**: passing props through components that don't need them. Fixed with Context API (`createContext` -> `Provider` -> `useContext`).
