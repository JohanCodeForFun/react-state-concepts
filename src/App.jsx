import "./App.css";
import Counter from "./components/Counter";
import Header from "./components/Header";
import { useState } from "react";
import { CountContext } from "./context/CountContext";

function App() {
  const [count, addToCount] = useState(0);

  return (
    <>
      <CountContext value={{ count, addToCount }}>
        <Header />
        <Counter />
      </CountContext>
    </>
  );
}

export default App;
