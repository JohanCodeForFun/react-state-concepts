import "./App.css";
import Counter from "./components/Counter";
import Header from "./components/Header";
import { useReducer } from "react";
import { countReducer } from "./reducer/countReducer";

function App() {
  const [state, dispatch] = useReducer(countReducer, { count: 0 });

  return (
    <>
      <Header count={state.count} />
      <Counter count={state.count} dispatch={dispatch} />
    </>
  );
}

export default App;
