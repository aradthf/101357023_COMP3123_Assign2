import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../api";

function ViewEmployee() {
  const { id } = useParams();
  const [emp, setEmp] = useState(null);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await api.get(`/employees/${id}`);
        setEmp(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    load();
  }, [id]);

  if (!emp) return <div className="form-card">Loading...</div>;

  const imageUrl = emp.profileImage
    ? `http://localhost:5000/uploads/${emp.profileImage}`
    : null;

  return (
    <div className="form-card">
      <h2 className="page-title">Employee Details</h2>
      {imageUrl && (
        <img
          src={imageUrl}
          alt="Profile"
          style={{ maxWidth: 150, marginBottom: 15 }}
        />
      )}
      <p>
        <strong>Name:</strong> {emp.firstName} {emp.lastName}
      </p>
      <p>
        <strong>Email:</strong> {emp.email}
      </p>
      <p>
        <strong>Department:</strong> {emp.department}
      </p>
      <p>
        <strong>Position:</strong> {emp.position}
      </p>
      <p>
        <strong>Salary:</strong> {emp.salary}
      </p>
    </div>
  );
}

export default ViewEmployee;
