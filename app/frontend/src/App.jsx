import { useState, useEffect } from "react";

export default function App() {
  const [students, setStudents] = useState([]);
  const [containerId, setContainerId] = useState("");
  const [name, setName] = useState("");
  const [course, setCourse] = useState("");
  const [status, setStatus] = useState("");

  const fetchStudents = async () => {
    try {
      const res = await fetch("/api/students");
      const data = await res.json();
      setStudents(data.students || []);
      setContainerId(data.backendContainer || "");
      setStatus("Connected to Backend & MySQL!");
    } catch (err) {
      setStatus("Connection Failed! Check Backend (Port 3000) & MySQL.");
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!name || !course) return;
    await fetch("/api/students", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, course })
    });
    setName("");
    setCourse("");
    fetchStudents();
  };

  return (
    <div style={{ fontFamily: "sans-serif", maxWidth: "650px", margin: "40px auto", padding: "20px", border: "1px solid #ddd", borderRadius: "8px" }}>
      <h2>🐳 3-Tier Docker Lab Exam (React + Node + MySQL)</h2>
      <p style={{ color: "green", fontWeight: "bold" }}>{status}</p>
      {containerId && <p><strong>Served by Backend Container:</strong> {containerId}</p>}

      <form onSubmit={handleAdd} style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
        <input
          type="text"
          placeholder="Student Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{ padding: "8px", flex: 1 }}
        />
        <input
          type="text"
          placeholder="Course Name"
          value={course}
          onChange={(e) => setCourse(e.target.value)}
          style={{ padding: "8px", flex: 1 }}
        />
        <button type="submit" style={{ padding: "8px 16px", background: "#007bff", color: "#fff", border: "none", borderRadius: "4px", cursor: "pointer" }}>
          Add to MySQL
        </button>
      </form>

      <table border="1" cellPadding="10" style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr style={{ background: "#f4f4f4" }}>
            <th>ID</th>
            <th>Name</th>
            <th>Course</th>
          </tr>
        </thead>
        <tbody>
          {students.map((s) => (
            <tr key={s.id}>
              <td>{s.id}</td>
              <td>{s.name}</td>
              <td>{s.course}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

