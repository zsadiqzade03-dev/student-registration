import React from "react";
import StudentCard from "./StudentCard";

function StudentList({ students, deleteStudent }) {

  return (
    <div className="list-card">

      <div className="list-heading">

        <div>
          <h2>Registered Students</h2>
          <p>All registered students are listed here.</p>
        </div>

        <div className="student-count">
          {students.length}
        </div>

      </div>

      <div className="student-list">

        {students.length === 0 ? (

          <div className="empty-message">
            <div className="empty-icon">+</div>
            <h3>No students yet</h3>
            <p>Register your first student using the form.</p>
          </div>

        ) : (

          students.map((student) => (
            <StudentCard
              key={student.id}
              student={student}
              deleteStudent={deleteStudent}
            />
          ))

        )}

      </div>

    </div>
  );
}

export default StudentList;
