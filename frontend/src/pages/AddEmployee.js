import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";

function AddEmployee() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    department: "",
    position: "",
    salary: "",
  });
  const [file, setFile] = useState(null);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const data = new FormData();
      Object.entries(form).forEach(([key, value]) =>
        data.append(key, value)
      );
      if (file) {
        data.append("profileImage", file);
      }

      await api.post("/employees", data, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      alert("Employee created");
      navigate("/");
    } catch (err) {
      console.error(err);
      setError("Create employee failed");
    }
  };

  return (
    <div className="form-card">
      <h2 className="page-title">Add Employee</h2>
      {error && <p style={{ color: "red" }}>{error}</p>}
      <form onSubmit={handleSubmit}>
        <label>First Name</label>
        <input
          name="firstName"
          value={form.firstName}
          onChange={handleChange}
          required
        />
        <label>Last Name</label>
        <input
          name="lastName"
          value={form.lastName}
          onChange={handleChange}
          required
        />
        <label>Email</label>
        <input
          name="email"
          type="email"
          value={form.email}
          onChange={handleChange}
          required
        />
        <label>Department</label>
        <input
          name="department"
          value={form.department}
          onChange={handleChange}
        />
        <label>Position</label>
        <input
          name="position"
          value={form.position}
          onChange={handleChange}
        />
        <label>Salary</label>
        <input
          name="salary"
          type="number"
          value={form.salary}
          onChange={handleChange}
        />

        <label>Profile Image</label>
        <input
          type="file"
          accept="image/*"
          onChange={(e) => setFile(e.target.files[0])}
        />

        <button type="submit" className="primary">
          Save
        </button>
      </form>
    </div>
  );
}

export default AddEmployee;
