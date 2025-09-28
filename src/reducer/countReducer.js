export function countReducer(state, action) {
  switch (action.type) {
    case "increment": {
      return { count: state.count + 1 };
    }

    default: {
      throw Error("Unknown action: " + action.type);
    }
  }
}
