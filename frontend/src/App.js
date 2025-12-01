import React from "react";
import { Routes, Route, Link, useNavigate } from "react-router-dom";
import "./styles.css";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import EmployeeList from "./pages/EmployeeList";
import AddEmployee from "./pages/AddEmployee";
import EditEmployee from "./pages/EditEmployee";
import ViewEmployee from "./pages/ViewEmployee";

function Navbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };
  return (
    <div className="navbar">
      <div>
        <Link to="/">Employees</Link>
        <Link to="/add">Add Employee</Link>
      </div>
      <div>
        {token ? (
          <>
            <button className="secondary" onClick={handleLogout}>
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/signup">Signup</Link>
          </>
        )}
      </div>
    </div>
  );
}

function App() {
  return (
    <div className="app-container">
      <Navbar />
      <Routes>
        <Route path="/" element={<EmployeeList />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/add" element={<AddEmployee />} />
        <Route path="/employees/:id/edit" element={<EditEmployee />} />
        <Route path="/employees/:id" element={<ViewEmployee />} />
      </Routes>
    </div>
  );
}

export default App;
