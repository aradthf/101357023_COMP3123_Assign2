import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api";

function EmployeeList() {
  const [employees, setEmployees] = useState([]);
  const [department, setDepartment] = useState("");
  const [position, setPosition] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const loadEmployees = async () => {
    try {
      setError("");
      let url = "/employees";

      const params = [];
      if (department) params.push(`department=${encodeURIComponent(department)}`);
      if (position) params.push(`position=${encodeURIComponent(position)}`);
      if (params.length > 0) url = `/employees/search?${params.join("&")}`;

      const res = await api.get(url);
      setEmployees(res.data);
    } catch (err) {
      console.error(err);
      if (err.response && err.response.status === 401) {

        navigate("/login");
      } else {
        setError("Failed to load employees");
      }
    }
  };

  useEffect(() => {
    loadEmployees();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this employee?")) return;

    try {
      await api.delete(`/employees/${id}`);
      await loadEmployees();
    } catch (err) {
      console.error(err);
      alert("Delete failed");
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    loadEmployees();
  };

  return (
    <div className="table-card">
      <h2 className="page-title">Employees</h2>

      <form onSubmit={handleSearch} style={{ marginBottom: 15 }}>
        <div style={{ display: "flex", gap: 10 }}>
          <div style={{ flex: 1 }}>
            <label>Department</label>
            <input
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
              placeholder="IT, HR, Sales..."
            />
          </div>
          <div style={{ flex: 1 }}>
            <label>Position</label>
            <input
              value={position}
              onChange={(e) => setPosition(e.target.value)}
              placeholder="Developer, Manager..."
            />
          </div>
          <div style={{ alignSelf: "flex-end" }}>
            <button type="submit" className="primary">
              Search
            </button>
          </div>
        </div>
      </form>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <table className="table">
        <thead>
          <tr>
            <th>First</th>
            <th>Last</th>
            <th>Email</th>
            <th>Dept</th>
            <th>Position</th>
            <th>Salary</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {employees.map((emp) => (
            <tr key={emp._id}>
              <td>{emp.firstName}</td>
              <td>{emp.lastName}</td>
              <td>{emp.email}</td>
              <td>{emp.department}</td>
              <td>{emp.position}</td>
              <td>{emp.salary}</td>
              <td>
                <Link to={`/employees/${emp._id}`}>
                  <button className="secondary">View</button>
                </Link>{" "}
                <Link to={`/employees/${emp._id}/edit`}>
                  <button className="primary">Edit</button>
                </Link>{" "}
                <button
                  className="danger"
                  onClick={() => handleDelete(emp._id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
          {employees.length === 0 && (
            <tr>
              <td colSpan="7" style={{ textAlign: "center" }}>
                No employees found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default EmployeeList;
