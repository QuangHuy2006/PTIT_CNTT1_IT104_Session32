import React, { useReducer } from 'react'
type Action = { type: "random" };
type State = number[];
const reducer = (state: State, action: Action) => {
  switch (action.type) {
    case "random":
      return [...state, Math.ceil(Math.random() * 100)];
    default:
      return state;
  }
};
export default function GenerateRandom() {
    const [state, dispatch] = useReducer(reducer, []);
  return (
    <div>
        <span>[{state}]</span>
      <button onClick={() => dispatch({type: "random"})}>Random</button>
    </div>
  )
}
