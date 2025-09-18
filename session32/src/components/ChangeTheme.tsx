import React, { useEffect, useReducer } from "react";
type Theme = { mode: boolean};
type Action = { type: "setTheme" };
const reducer = (state: Theme, action: Action): Theme => {
  switch (action.type) {
    case "setTheme":
        return {mode: !state.mode}
    default:
        return state;    
  }
};
export default function ChangeTheme() {
    const [state, dispatch] = useReducer(reducer, {mode: false});
    useEffect(() => {
        document.body.classList.toggle("light");
    }, [state.mode])
  return <div>
    <input type="checkbox" onChange={() => dispatch({type: "setTheme"}
    )}/>
  </div>;
}
