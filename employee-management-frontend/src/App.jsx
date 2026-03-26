import { useState, useEffect } from "react";
import EmployeeTable from "./components/EmployeeTable";
import EmployeeModal from "./components/EmployeeModal";
import "./App.css";

function App() {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [editEmployee, setEditEmployee] = useState(null);

  const API_URL = "http://localhost:8080/api/employees";

  const fetchEmployees = async () => {
    try {
      setLoading(true);
      const res = await fetch(API_URL);
      if (!res.ok) throw new Error("Failed to fetch employees");
      const data = await res.json();
      setEmployees(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  const handleAdd = () => {
    setEditEmployee(null);
    setModalOpen(true);
  };

  const handleEdit = (employee) => {
    setEditEmployee(employee);
    setModalOpen(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this employee?")) return;
    try {
      const res = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Failed to delete employee");
      fetchEmployees();
    } catch (err) {
      alert(err.message);
    }
  };

  const handleSave = async (formData, id) => {
    const method = id ? "PUT" : "POST";
    const url = id ? `${API_URL}/${id}` : API_URL;

    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    });

    if (!res.ok) {
      const errData = await res.json();
      throw errData; // pass validation errors to modal
    }

    setModalOpen(false);
    fetchEmployees();
  };

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-inner">
          <div className="header-brand">
            <span className="brand-icon">⬡</span>
            <div>
              <h1>EmpSphere</h1>
              <p>Employee Management System</p>
            </div>
          </div>
          <div className="header-meta">
            <span className="employee-count">{employees.length} Employees</span>
          </div>
        </div>
      </header>

      <main className="app-main">
        <div className="table-header">
          <div>
            <h2>All Employees</h2>
            <p className="subtitle">Manage your workforce records</p>
          </div>
          <button className="btn-add" onClick={handleAdd}>
            <span>+</span> Add Employee
          </button>
        </div>

        {loading && (
          <div className="state-box">
            <div className="spinner" />
            <p>Loading employees...</p>
          </div>
        )}

        {error && (
          <div className="state-box error">
            <span>⚠</span>
            <p>{error}</p>
            <button onClick={fetchEmployees}>Retry</button>
          </div>
        )}

        {!loading && !error && (
          <EmployeeTable
            employees={employees}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        )}
      </main>

      {modalOpen && (
        <EmployeeModal
          employee={editEmployee}
          onSave={handleSave}
          onClose={() => setModalOpen(false)}
        />
      )}
    </div>
  );
}

export default App;
