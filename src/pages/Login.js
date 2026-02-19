import React from "react";

function Login() {
  return (
    <div className="container">
      <h2>Login</h2>
      <input placeholder="Email" />
      <br /><br />
      <input type="password" placeholder="Password" />
      <br /><br />
      <button className="button">Login</button>
    </div>
  );
}

export default Login;
