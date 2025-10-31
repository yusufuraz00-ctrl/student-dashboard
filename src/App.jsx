import { useState } from "react";
import StudentList from "./components/StudentList";
import StudentForm from "./components/StudentForm";
import StudentControls from "./components/StudentControls";
import "./styles/lab-styles.css";

const initialStudents = [
  { id: 1, name: "Ali", grade: 85 },
  { id: 2, name: "Veli", grade: 72 },
  { id: 3, name: "Ayşe", grade: 55 },
  { id: 4, name: "Fatma", grade: 90 },
  { id: 5, name: "Mehmet", grade: 48 },
];

function App() {
  const [students, setStudents] = useState(initialStudents);

  const [filterBy, setFilterBy] = useState("all");
  const [sortBy, setSortBy] = useState("high-low");
  const [searchQuery, setSearchQuery] = useState("");

  const addStudent = (newStudent) => {
    setStudents((prevStudents) => [...prevStudents, newStudent]);
  };

  const deleteStudent = (id) => {
    setStudents((prevStudents) =>
      prevStudents.filter((student) => student.id !== id)
    );
  };

  let visibleStudents = [...students];

  if (filterBy === "pass") {
    visibleStudents = visibleStudents.filter((student) => student.grade > 60);
  } else if (filterBy === "fail") {
    visibleStudents = visibleStudents.filter((student) => student.grade <= 60);
  }

  if (searchQuery) {
    visibleStudents = visibleStudents.filter((student) =>
      student.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }

  visibleStudents.sort((a, b) => {
    if (sortBy === "high-low") {
      return b.grade - a.grade;
    } else {
      return a.grade - b.grade;
    }
  });

  const showEmptyMessage = students.length === 0;
  const showNoResultsMessage =
    students.length > 0 && visibleStudents.length === 0;

  return (
    <div className="app">
      <h1 className="header">Student Dashboard</h1>

      <StudentForm onAdd={addStudent} students={students} />

      <StudentControls
        filterBy={filterBy}
        setFilterBy={setFilterBy}
        sortBy={sortBy}
        setSortBy={setSortBy}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />

      {showEmptyMessage && (
        <p className="no-data">No students yet. Use the form above.</p>
      )}

      {showNoResultsMessage && (
        <p className="no-data">
          No students match
          {searchQuery ? <em> "{searchQuery}"</em> : " your filters"}.
        </p>
      )}

      {!showEmptyMessage && !showNoResultsMessage && (
        <StudentList students={visibleStudents} onDelete={deleteStudent} />
      )}
    </div>
  );
}

export default App;