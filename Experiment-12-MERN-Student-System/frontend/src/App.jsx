import { useEffect, useState } from "react";
import { getStudents, addStudent, deleteStudent } from "./services/studentService";
import "./App.css";

function App() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState({ rollNo: "", name: "", age: "", branch: "" });
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function loadStudents() {
    try {
      const data = await getStudents();
      setStudents(data);
    } catch (err) {
      setError(err.message);
    }
  }

  useEffect(() => {
    loadStudents();
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    setMessage("");
    setError("");
    try {
      await addStudent({
        rollNo: form.rollNo,
        name: form.name,
        age: Number(form.age),
        branch: form.branch,
      });
      setForm({ rollNo: "", name: "", age: "", branch: "" });
      setMessage("Student added");
      await loadStudents();
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDelete(id) {
    setMessage("");
    setError("");
    try {
      await deleteStudent(id);
      setMessage("Student deleted");
      await loadStudents();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="container">
      <h1>Student Management System</h1>
      <form className="student-form" onSubmit={handleSubmit}>
        <input
          placeholder="Roll No"
          value={form.rollNo}
          onChange={(e) => setForm({ ...form, rollNo: e.target.value })}
          required
        />
        <input
          placeholder="Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          required
        />
        <input
          type="number"
          placeholder="Age"
          value={form.age}
          onChange={(e) => setForm({ ...form, age: e.target.value })}
          required
        />
        <input
          placeholder="Branch"
          value={form.branch}
          onChange={(e) => setForm({ ...form, branch: e.target.value })}
          required
        />
        <button type="submit">Add Student</button>
      </form>

      {message && <p className="status success">{message}</p>}
      {error && <p className="status error">{error}</p>}

      <h2>Students</h2>
      <ul className="student-list">
        {students.map((s) => (
          <li key={s._id}>
            <span>
              <strong>{s.rollNo}</strong> — {s.name} — {s.age} — {s.branch}
            </span>
            <button className="delete-btn" onClick={() => handleDelete(s._id)}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
