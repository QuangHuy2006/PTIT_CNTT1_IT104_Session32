import React, { useReducer } from "react";
type Action = { type: "change" };
type State = { text: string };
const reducer = (state: State, action: Action) => {
  switch (action.type) {
    case "change":
      return {text: "RikkeuSolr"};
    default:
      return state;
  }
};
export default function GenerateRandom() {
  const [state, dispatch] = useReducer(reducer, {text: "Rikkaj Acedymu"});
  return (
    <div style={{display: 'flex', flexDirection: "column"}}>
      <span>{state.text}</span>
      <button onClick={() => dispatch({ type: "change" })}>Change</button>
    </div>
  );
}
