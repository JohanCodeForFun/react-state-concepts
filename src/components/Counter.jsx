function Counter({ count, dispatch }) {
  function handleClick() {
    dispatch({ type: "increment" });
  }

  return (
    <div className="card">
      <button onClick={handleClick}>count is {count}</button>
    </div>
  );
}

export default Counter;
