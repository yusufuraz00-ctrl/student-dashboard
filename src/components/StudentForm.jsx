import { useState } from "react";

function StudentForm({ onAdd, students }) {
  const [name, setName] = useState("");
  const [grade, setGrade] = useState("");
  const [error, setError] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError(null);

    const trimmedName = name.trim();
    const gradeNumber = Number(grade);

    if (!trimmedName || grade === "") {
      setError("Both name and grade fields are required.");
      return;
    }

    if (isNaN(gradeNumber) || gradeNumber < 0 || gradeNumber > 100) {
      setError("Grade must be a number between 0 and 100.");
      return;
    }

    const existingStudent = students.find(
      (student) => student.name.toLowerCase() === trimmedName.toLowerCase()
    );

    if (existingStudent) {
      setError(`A student named "${trimmedName}" already exists.`);
      return;
    }

    onAdd({
      id: Date.now(),
      name: trimmedName,
      grade: gradeNumber,
    });

    setName("");
    setGrade("");
  };

  return (
    <>
      <form className="student-form" onSubmit={handleSubmit}>
        <input
          type="text"
          className="input"
          placeholder="Student Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="number"
          className="input input-grade"
          placeholder="Grade (0-100)"
          value={grade}
          onChange={(e) => setGrade(e.target.value)}
        />
        <button type="submit" className="btn">
          Add Student
        </button>
      </form>
      {error && <p className="form-error">{error}</p>}
    </>
  );
}

export default StudentForm;