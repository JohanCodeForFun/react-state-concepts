import { createContext } from "react";

export const CountContext = createContext({
  addToCount: () => {},
  count: 0,
});
