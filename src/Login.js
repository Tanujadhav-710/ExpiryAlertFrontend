function Login() {
  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h2>Login</h2>

      <input
        type="email"
        placeholder="Enter Email"
        style={{ padding: "10px", width: "250px", margin: "10px" }}
      />

      <br />

      <input
        type="password"
        placeholder="Enter Password"
        style={{ padding: "10px", width: "250px", margin: "10px" }}
      />

      <br />

      <button style={{ padding: "10px 20px" }}>
        Login
      </button>
    </div>
  );
}

export default Login;