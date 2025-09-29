Här är en minimal implementation av hooken useCount() + nödvändiga små ändringar.

1. Uppdatera context-filen.

```javascript
import { createContext, useContext } from "react";

export const CountContext = createContext(undefined);

export function useCount() {
  const ctx = useContext(CountContext);
  if (!ctx) {
    throw new Error("useCount måste anropas inuti <CountContext>");
  }
  return ctx;
}
```

2. Korrigera Provider i App.jsx (du använder just nu den framtida React 19‑genvägen, byt till .Provider om du kör React 18).

```jsx
// ...existing code...
return (
  <>
    <CountContext.Provider value={{ count, addToCount }}>
      <Header />
      <Counter />
    </CountContext.Provider>
  </>
);
// ...existing code...
```

3. Använd hooken i Counter.jsx.

```jsx
// ...existing code...
import { useCount } from "../context/CountContext";

function Counter() {
  const { count, addToCount } = useCount();

  return (
    <div className="card">
      <button onClick={() => addToCount((c) => c + 1)}>count is {count}</button>
    </div>
  );
}
// ...existing code...
```

(Om Header.jsx också läser count: byt till useCount där på samma sätt.)

Klart. Hooken ger tidigt fel om Provider saknas. Vill du även skapa en CountProvider-komponent säg till.
