import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api";

function EditEmployee() {
  const { id } = useParams();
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

  useEffect(() => {
    const load = async () => {
      try {
        const res = await api.get(`/employees/${id}`);
        const { firstName, lastName, email, department, position, salary } =
          res.data;
        setForm({
          firstName: firstName || "",
          lastName: lastName || "",
          email: email || "",
          department: department || "",
          position: position || "",
          salary: salary || "",
        });
      } catch (err) {
        console.error(err);
      }
    };
    load();
  }, [id]);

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

      await api.put(`/employees/${id}`, data, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      alert("Employee updated");
      navigate("/");
    } catch (err) {
      console.error(err);
      setError("Update employee failed");
    }
  };

  return (
    <div className="form-card">
      <h2 className="page-title">Edit Employee</h2>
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

        <label>New Profile Image (optional)</label>
        <input
          type="file"
          accept="image/*"
          onChange={(e) => setFile(e.target.files[0])}
        />

        <button type="submit" className="primary">
          Update
        </button>
      </form>
    </div>
  );
}

export default EditEmployee;
