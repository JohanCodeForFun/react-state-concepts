import { useContext } from "react";
import { CountContext } from "../context/CountContext";

function Header() {
  const { count } = useContext(CountContext);

  return <h1>Vite + React ({count})</h1>;
}

export default Header;
