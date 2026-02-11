import { useEffect, useState } from "react";
import axios from "axios";

function UpdateVendor() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/users?role=vendor")
      .then((res) => setUsers(res.data));
  }, []);

  const handleUpdate = async (id) => {
    const newName = prompt("Enter new name");

    if (!newName) return;

    await axios.put(`http://localhost:5000/api/users/${id}`, {
      name: newName,
    });

    alert("Updated Successfully");
    window.location.reload();
  };

  return (
    <div>
      <h2>Update Vendor</h2>

      {users.map((user) => (
        <div key={user._id}>
          {user.name} ({user.email})
          <button onClick={() => handleUpdate(user._id)}>Update</button>
        </div>
      ))}
    </div>
  );
}

export default UpdateVendor;
