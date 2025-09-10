import React, { useContext } from "react";
import { UserContext } from "../contexts/UserContext";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const { login } = useContext(UserContext);
  const navigate = useNavigate();

  function handleDemoLogin() {
    login({ id: "u1", name: "Kowsalya", enrolled: [] });
    navigate("/courses");
  }

  return (
    <div>
      <h2>Login</h2>
      <button onClick={handleDemoLogin}>Login as Demo User</button>
    </div>
  );
}
