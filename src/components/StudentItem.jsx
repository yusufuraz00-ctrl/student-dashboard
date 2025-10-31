function StudentItem({ student, onDelete }) {
  const passed = student.grade > 60;
  const statusText = passed ? "Pass" : "Fail";
  const statusClass = passed ? "student-pass" : "student-fail";

  return (
    <li className={`student-item ${statusClass}`}>
      <div>
        <span className="student-name">{student.name}</span>
        <span className="student-grade">(Grade: {student.grade})</span>
        <span className="student-status">{statusText}</span>
      </div>

      <button
        className="delete-btn"
        onClick={() => onDelete(student.id)}
      >
        Delete
      </button>
    </li>
  );
}

export default StudentItem;