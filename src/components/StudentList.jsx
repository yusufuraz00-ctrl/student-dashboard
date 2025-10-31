import StudentItem from "./StudentItem";

function StudentList({ students, onDelete }) {
  return (
    <ul className="student-list">
      {students.map((student) => (
        <StudentItem
          key={student.id}
          student={student}
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
}

export default StudentList;