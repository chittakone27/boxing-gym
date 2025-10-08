import { useState } from "react";

const API_URL = "https://jbkckudurbppwxhdejgf.hasura.ap-southeast-1.nhost.run/api/rest/insertuser";
const ADMIN_SECRET = "qqhuk!p#A0^QxfAYcXvX7'3aK4T6EDB;";

export default function InsertUserForm() {
  const [formData, setFormData] = useState({
    UserName: "",
    Lastname: "",
    PhoneNumber: "",
    Role: "",
    DateOfBirth: ""
  });

  const [response, setResponse] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-hasura-admin-secret": ADMIN_SECRET
        },
        body: JSON.stringify(formData)
      });

      const data = await res.json();
      setResponse(JSON.stringify(data, null, 2));

    } catch (err) {
      setResponse("Error: " + err.message);
    }
  };

  return (
    <div style={{ maxWidth: "400px", margin: "auto" }}>
      <h2>Create New User</h2>
      <form onSubmit={handleSubmit}>
        <label>User Name:</label>
        <input type="text" name="UserName" value={formData.UserName} onChange={handleChange} required />
        <br />

        <label>Last Name:</label>
        <input type="text" name="Lastname" value={formData.Lastname} onChange={handleChange} required />
        <br />

        <label>Phone Number:</label>
        <input type="text" name="PhoneNumber" value={formData.PhoneNumber} onChange={handleChange} />
        <br />

        <label>Role:</label>
        <input type="text" name="Role" value={formData.Role} onChange={handleChange} />
        <br />

        <label>Date of Birth:</label>
        <input type="date" name="DateOfBirth" value={formData.DateOfBirth} onChange={handleChange} />
        <br />

        <button type="submit">Create User</button>
      </form>

      {response && (
        <pre style={{ background: "#f4f4f4", padding: "10px", marginTop: "10px" }}>
          {response}
        </pre>
      )}
    </div>
  );
}
