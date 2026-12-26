import React, { useState } from "react";

function RegistrationForm({ addStudent }) {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [course, setCourse] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    const newStudent = {
      id: Date.now(),
      name: name,
      email: email,
      phone: phone,
      course: course
    };

    addStudent(newStudent);

    setName("");
    setEmail("");
    setPhone("");
    setCourse("");
  }

  return (
    <div className="form-card">

      <div className="card-heading">
        <h2>Register New Student</h2>
        <p>Fill in the information to register a student.</p>
      </div>

      <form onSubmit={handleSubmit}>

        <div className="input-group">
          <label>Full Name</label>
          <input
            type="text"
            placeholder="Enter full name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        <div className="input-group">
          <label>Email Address</label>
          <input
            type="email"
            placeholder="Enter email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className="input-group">
          <label>Phone Number</label>
          <input
            type="tel"
            placeholder="Enter phone number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            required
          />
        </div>

        <div className="input-group">
          <label>Course</label>

          <select
            value={course}
            onChange={(e) => setCourse(e.target.value)}
            required
          >
            <option value="">Choose a course</option>
            <option value="Frontend Development">
              Frontend Development
            </option>
            <option value="Backend Development">
              Backend Development
            </option>
            <option value="Python">
              Python
            </option>
            <option value="C#">
              C#
            </option>
            <option value="UI/UX Design">
              UI/UX Design
            </option>
          </select>
        </div>

        <button type="submit" className="register-btn">
          Register Student
        </button>

      </form>

    </div>
  );
}

export default RegistrationForm;
