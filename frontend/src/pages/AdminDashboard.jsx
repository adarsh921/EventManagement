import { useNavigate } from "react-router-dom";

function AdminDashboard() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <div style={styles.container}>
      {/* Top Buttons */}
      <div style={styles.topBar}>
        <button style={styles.button}>Home</button>
        <button style={styles.button} onClick={handleLogout}>
          Logout
        </button>
      </div>

      {/* Welcome */}
      <div style={styles.centerBox}>
        <h2>Welcome Admin</h2>
      </div>

      {/* Bottom Buttons */}
      <button
        style={styles.button}
        onClick={() => navigate("/admin/maintain-user")}
      >
        Maintain User
      </button>

      <button
        style={styles.button}
        onClick={() => navigate("/admin/maintain-vendor")}
      >
        Maintain Vendor
      </button>
    </div>
  );
}

const styles = {
  container: {
    width: "80%",
    margin: "50px auto",
    padding: "40px",
    backgroundColor: "#eee",
    textAlign: "center",
  },
  topBar: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "40px",
  },
  centerBox: {
    marginBottom: "60px",
  },
  bottomSection: {
    display: "flex",
    justifyContent: "space-around",
  },
  button: {
    padding: "10px 30px",
    borderRadius: "8px",
    border: "2px solid green",
    backgroundColor: "white",
    cursor: "pointer",
  },
};

export default AdminDashboard;
