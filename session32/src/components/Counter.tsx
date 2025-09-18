import React, { useReducer } from "react";
type Action = { type: "increment" } | { type: "decreament" };
type State = { count: number };
const reducer = (state: State, action: Action) => {
  switch (action.type) {
    case "increment":
      return {count: state.count + 1};
    case "decreament":
      return {count: state.count - 1};
    default:
      return state;
  }
};
export default function Counter() {
    const [state, dispatch] = useReducer(reducer, {count: 0});
  return (

      <div>
        <button onClick={() => dispatch({type: "increment"})}>Tăng</button>
        <span>{state.count}</span>
        <button onClick={() => dispatch({type: "decreament"})}>Giảm</button>
      </div>
    )
}
