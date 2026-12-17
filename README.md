# react-sm-demo

Small, focused React code examples, one concept per folder.

| Folder | Topic | What it shows |
|---|---|---|
| `01-usestate-intro` | `useState` basics | Initial value, initializer function, both setter forms, batching, immutability, replace vs merge |
| `02-shopping-cart` | `useState` in a real app | Shopping cart with lazy initialization, updater functions, derived values, the `key` prop and `useEffect` |

More folders covering other React concepts may be added over time.

## Run an example

1. Create a Vite React app: `npm create vite@latest demo -- --template react`
2. `cd demo && npm install`
3. Replace `src/App.jsx` with the `App.jsx` from one of the folders above.
4. In `src/main.jsx`, delete the line `import './index.css'`.
5. `npm run dev` and open the address it prints.
