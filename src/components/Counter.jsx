import { useContext } from "react";
import { CountContext } from "../context/CountContext";

function Counter() {
  const { count, addToCount } = useContext(CountContext);

  return (
    <div className="card">
      <button onClick={() => addToCount((count) => count + 1)}>
        count is {count}
      </button>
    </div>
  );
}

export default Counter;
