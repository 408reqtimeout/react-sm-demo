# useState in React: reel code

Code for two short Instagram reels on React's `useState` hook.

| Folder | Reel | What it shows |
|---|---|---|
| `01-usestate-intro` | Introduction | Initial value, initializer function, both setter forms, batching, immutability, replace vs merge |
| `02-shopping-cart` | Real-world example | Shopping cart with lazy initialization, updater functions, derived values, the `key` prop and `useEffect` |

## Run an example

1. Create a Vite React app: `npm create vite@latest demo -- --template react`
2. `cd demo && npm install`
3. Replace `src/App.jsx` with the `App.jsx` from one of the folders above.
4. In `src/main.jsx`, delete the line `import './index.css'`.
5. `npm run dev` and open the address it prints.
