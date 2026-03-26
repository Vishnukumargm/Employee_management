function EmployeeTable({ employees, onEdit, onDelete }) {
  if (employees.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon">👥</div>
        <h3>No employees yet</h3>
        <p>Click "Add Employee" to get started.</p>
      </div>
    );
  }

  return (
    <div className="table-wrapper">
      <table className="employee-table">
        <thead>
          <tr>
            <th>#</th>
            <th>First Name</th>
            <th>Last Name</th>
            <th>Email</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {employees.map((emp, index) => (
            <tr key={emp.id} className="table-row">
              <td className="row-num">{index + 1}</td>
              <td>{emp.firstName}</td>
              <td>{emp.lastName}</td>
              <td className="email-cell">{emp.email}</td>
              <td className="action-cell">
                <button
                  className="btn-update"
                  onClick={() => onEdit(emp)}
                  title="Update employee"
                >
                  ✏ Update
                </button>
                <button
                  className="btn-delete"
                  onClick={() => onDelete(emp.id)}
                  title="Delete employee"
                >
                  🗑 Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default EmployeeTable;
