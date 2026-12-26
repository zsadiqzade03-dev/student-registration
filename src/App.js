import React, { useState } from "react";

import RegistrationForm from "./components/RegistrationForm";
import StudentList from "./components/StudentList";

import "./App.css";

function App() {

  const [students, setStudents] = useState([]);

  function addStudent(student) {
    setStudents([...students, student]);
  }

  function deleteStudent(id) {
    setStudents(
      students.filter((student) => student.id !== id)
    );
  }

  return (
    <div className="container">

      <header className="header">

        <div>
          <h1>Student Registration</h1>
          <p>Manage your student registrations easily.</p>
        </div>

        <div className="header-logo">
          SR
        </div>

      </header>

      <main className="main-content">

        <RegistrationForm addStudent={addStudent} />

        <StudentList
          students={students}
          deleteStudent={deleteStudent}
        />

      </main>

      <footer>
        Student Registration System
      </footer>

    </div>
  );
}

export default App;
