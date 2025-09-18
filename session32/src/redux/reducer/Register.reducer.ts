import { State, Action } from "../action/Register.action";
export default function Register(state: State, action: Action): State {
  switch (action.type) {
    case "register":
      return { ...state, [action.field]: action.value };
    default:
      return state;
  }
};
