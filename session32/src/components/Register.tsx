import React, { useReducer } from "react";
import reducer from "../redux/reducer/Register.reducer";
import State from "../redux/action/Register.action"
const accountLocal = JSON.parse(localStorage.getItem("accountRegister") || "[]") as State[];
export default function Register() {
  const [state, dispatch] = useReducer(reducer, { email: "", password: "" });
  const handleSubmit = () => {
    const newAccount = {
        email: state.email,
        password: state.password,
    }
    accountLocal.push(newAccount);
    localStorage.setItem("accountRegister", JSON.stringify(accountLocal));
  }
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "9px",
        border: "1px solid whitesmoke",
        borderRadius: "8px",
      }}
    >
      <h3>Đăng ký</h3>
      <label>Nhập Email</label>
      <input
        style={{ padding: "8px" }}
        type="text"
        value={state.email}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
          dispatch({ type: "register", field: "email", value: e.target.value })
        }
      />
      <label>Nhập Password</label>
      <input
        style={{ padding: "8px" }}
        type="password"
        value={state.password}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
          dispatch({ type: "register", field: "password", value: e.target.value })
        }
      />
      <button onClick={handleSubmit}>Đăng ký</button>
    </div>
  );
}
