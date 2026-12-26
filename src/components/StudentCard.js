import React from "react";

function StudentCard({ student, deleteStudent }) {

  return (
    <div className="student-card">

      <div className="student-avatar">
        {student.name.charAt(0).toUpperCase()}
      </div>

      <div className="student-info">

        <h3>{student.name}</h3>

        <p>{student.email}</p>

        <p>{student.phone}</p>

        <span className="course-name">
          {student.course}
        </span>

      </div>

      <button
        className="delete-btn"
        onClick={() => deleteStudent(student.id)}
      >
        Delete
      </button>

    </div>
  );
}

export default StudentCard;
