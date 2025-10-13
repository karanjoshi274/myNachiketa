import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Create = () => {
  const [values, setValues] = useState({
    name: "",
    email: "",
    position: "",
    salary: "",
  });

  const navigate = useNavigate();

  // ✅ Define posOptions to fix the "posOptions is not defined" error
  const posOptions = [
    { value: "HR", label: "HR" },
    { value: "Developer", label: "Developer" },
    { value: "Manager", label: "Manager" },
    { value: "Sales", label: "Sales" },
    { value: "Intern", label: "Intern" },
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    axios
      .post("http://localhost:8081/create", values)
      .then((res) => {
        console.log(res);
        navigate("/");
      })
      .catch((err) => console.log(err));
  };

  return (
    <div className="d-flex vh-100 bg-light justify-content-center align-items-center">
      <div className="w-50 bg-white rounded p-4 shadow">
        <h2 className="mb-4 text-center">Add Employee</h2>

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label>Name</label>
            <input
              type="text"
              placeholder="Enter Name"
              className="form-control"
              onChange={(e) => setValues({ ...values, name: e.target.value })}
            />
          </div>

          <div className="mb-3">
            <label>Email</label>
            <input
              type="email"
              placeholder="Enter Email"
              className="form-control"
              onChange={(e) => setValues({ ...values, email: e.target.value })}
            />
          </div>

          <div className="mb-3">
            <label>Position</label>
            <select
              className="form-control"
              onChange={(e) => setValues({ ...values, position: e.target.value })}
            >
              <option value="">Select Position</option>
              {posOptions.map((pos) => (
                <option key={pos.value} value={pos.value}>
                  {pos.label}
                </option>
              ))}
            </select>
          </div>

          <div className="mb-3">
            <label>Salary</label>
            <input
              type="number"
              placeholder="Enter Salary"
              className="form-control"
              onChange={(e) => setValues({ ...values, salary: e.target.value })}
            />
          </div>

          <button type="submit" className="btn btn-success w-100">
            Submit
          </button>
        </form>
      </div>
    </div>
  );
};

export default Create;
