import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function AddUser() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async () => {
    try {
      await axios.post("http://localhost:5000/api/users", {
        name,
        email,
        password,
        role: "user",
      });

      alert("User Added Successfully");
      navigate("/admin/maintain-user");
    } catch (error) {
      alert("Error adding user");
    }
  };

  return (
    <div>
      <h2>Add User</h2>

      <input placeholder="Name" onChange={(e) => setName(e.target.value)} />
      <input placeholder="Email" onChange={(e) => setEmail(e.target.value)} />
      <input
        placeholder="Password"
        type="password"
        onChange={(e) => setPassword(e.target.value)}
      />

      <button onClick={handleSubmit}>Add User</button>
    </div>
  );
}

export default AddUser;
