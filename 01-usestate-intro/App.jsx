import { useState } from "react";

const CSS = `
  * { box-sizing: border-box; }
  body { margin: 0; background: #f4f9f6; color: #11211a; font-family: system-ui, -apple-system, "Segoe UI", sans-serif; }
  .page { max-width: 760px; margin: 0 auto; padding: 40px 20px 64px; }
  .badge { display: inline-block; background: #0b5234; color: #fff; font-size: 13px; font-weight: 700; letter-spacing: 0.08em; padding: 6px 14px; border-radius: 999px; }
  h1 { margin: 14px 0 6px; font-size: 44px; color: #168c4a; }
  .sub { margin: 0 0 28px; color: #5b6e65; font-size: 18px; }
  .state { display: grid; grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)); gap: 12px; margin-bottom: 28px; }
  .tile { background: #fff; border: 1px solid #cee2d6; border-radius: 16px; padding: 14px 16px; }
  .tile.wide { grid-column: 1 / -1; }
  .tile small { display: block; color: #5b6e65; font-size: 12px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.06em; margin-bottom: 4px; }
  .tile b { font-size: 22px; color: #0b5234; word-break: break-word; }
  .tile b.mono { font-family: ui-monospace, Menlo, Consolas, monospace; font-size: 15px; }
  section { background: #fff; border: 1px solid #cee2d6; border-radius: 20px; padding: 20px 22px; margin-bottom: 16px; }
  h2 { margin: 0 0 4px; font-size: 18px; color: #0b5234; }
  section p { margin: 0 0 14px; color: #5b6e65; font-size: 14px; }
  .row { display: flex; flex-wrap: wrap; gap: 10px; }
  button { background: #168c4a; color: #fff; border: 0; border-radius: 12px; padding: 11px 16px; font-size: 15px; font-weight: 600; cursor: pointer; transition: transform 0.08s, background 0.15s; }
  button:hover { background: #0b5234; }
  button:active { transform: scale(0.96); }
  button.bad { background: #fff; color: #be2828; border: 2px solid #be2828; }
  button.bad:hover { background: #fde8e8; }
`;

function computeInitial() {
  console.log("computeInitial ran");
  return 100;
}

export default function App() {
  // 1. Initial value: any type
  const [count, setCount] = useState(0);
  const [user, setUser] = useState({ name: "Asha", city: "Delhi" });
  const [items, setItems] = useState(["Keyboard"]);

  // 2. Initializer function: React calls it on the first render only
  const [big] = useState(() => computeInitial());

  const [log, setLog] = useState("");
  const [done, setDone] = useState(false);

  // 3. Setter, form 1: pass a new value
  const setToFive = () => setCount(5);

  // 4. Setter, form 2: pass an updater function
  const addTwoUpdater = () => {
    setCount((prev) => prev + 1);
    setCount((prev) => prev + 1); // result: +2
  };
  const addTwoStale = () => {
    setCount(count + 1);
    setCount(count + 1); // result: +1, both use the same snapshot
  };

  // 5. The variable in the current code still holds the old value
  const logOld = () => {
    setCount(count + 1);
    setLog(`logged ${count}`); // old value
  };

  // 6. Several updates in one event handler: one re-render
  const batch = () => {
    setCount(1);
    setUser({ ...user, name: "Ravi" });
    setDone(true);
  };

  // 7. Objects and arrays: never modify in place
  const mutate = () => {
    user.name = "Changed";
    setUser(user); // same reference: React sees no change
  };
  const copy = () => setUser({ ...user, name: "Ravi" });
  const replaceOnly = () => setUser({ name: "Ravi" }); // city is lost
  const addItem = () => setItems([...items, "Mouse"]);

  return (
    <div className="page">
      <style>{CSS}</style>
      <span className="badge">REACT TUTORIAL</span>
      <h1>useState</h1>
      <p className="sub">Click the buttons and watch the state change.</p>

      <div className="state">
        <div className="tile"><small>count</small><b id="count">count: {count}</b></div>
        <div className="tile"><small>initializer ran once</small><b id="big">big: {big}</b></div>
        <div className="tile"><small>done</small><b id="done">done: {String(done)}</b></div>
        <div className="tile wide"><small>user (object state)</small><b className="mono" id="user">{JSON.stringify(user)}</b></div>
        <div className="tile wide"><small>items (array state)</small><b className="mono" id="items">{items.join(", ")}</b></div>
        <div className="tile wide"><small>console message</small><b className="mono" id="log">{log}</b></div>
      </div>

      <section>
        <h2>1. Setter: a new value</h2>
        <p>React stores the value and re-renders.</p>
        <div className="row"><button onClick={setToFive}>set 5</button></div>
      </section>

      <section>
        <h2>2. Setter: an updater function</h2>
        <p>Two calls in a row: the stale version adds 1, the updater adds 2.</p>
        <div className="row">
          <button className="bad" onClick={addTwoStale}>+2 stale</button>
          <button onClick={addTwoUpdater}>+2 updater</button>
        </div>
      </section>

      <section>
        <h2>3. Snapshot and batching</h2>
        <p>The current code still sees the old value. Several updates in one handler cause one re-render.</p>
        <div className="row">
          <button onClick={logOld}>log old</button>
          <button onClick={batch}>batch</button>
        </div>
      </section>

      <section>
        <h2>4. Objects and arrays</h2>
        <p>Never modify in place. Copy with the spread operator. The setter replaces, it does not merge.</p>
        <div className="row">
          <button className="bad" onClick={mutate}>mutate</button>
          <button onClick={copy}>copy</button>
          <button className="bad" onClick={replaceOnly}>replace only</button>
          <button onClick={addItem}>add item</button>
        </div>
      </section>
    </div>
  );
}
