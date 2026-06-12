import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Login from "./Login";
import Register from "./Register";
import Dashboard from "./Dashboard";

function Home() {
  return (
    <div
      style={{
        textAlign: "center",
        marginTop: "100px",
      }}
    >
      <h1>Expiry Alert</h1>
      <p>Track expiry dates of medicines, groceries and cosmetics</p>

      <Link to="/login">
        <button style={{ margin: "10px", padding: "10px 20px" }}>
          Login
        </button>
      </Link>

      <Link to="/register">
        <button style={{ margin: "10px", padding: "10px 20px" }}>
          Register
        </button>
      </Link>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;