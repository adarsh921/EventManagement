import { useNavigate } from "react-router-dom";

function UserDashboard() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <div style={styles.wrapper}>
      {/* LEFT DROPDOWN PANEL */}
      <div style={styles.sidebar}>
        <h4>Drop Down</h4>
        <ul style={styles.menu}>
          <li>Catering</li>
          <li>Florist</li>
          <li>Decoration</li>
          <li>Lighting</li>
        </ul>
      </div>

      {/* MAIN CONTENT */}
      <div style={styles.main}>
        <div style={styles.header}>
          <h2>WELCOME USER</h2>
        </div>

        <div style={styles.buttonRow}>
          <button style={styles.button}>Vendor</button>
          <button style={styles.button}>Cart</button>
          <button style={styles.button}>Guest List</button>
          <button style={styles.button}>Order Status</button>
        </div>

        <div style={{ marginTop: "60px" }}>
          <button style={styles.button} onClick={handleLogout}>
            Logout
          </button>
        </div>
      </div>
    </div>
  );
}

const styles = {
  wrapper: {
    display: "flex",
    height: "100vh",
  },
  sidebar: {
    width: "200px",
    backgroundColor: "#a9c6e8",
    padding: "20px",
  },
  menu: {
    listStyle: "none",
    padding: 0,
  },
  main: {
    flex: 1,
    padding: "40px",
    textAlign: "center",
    backgroundColor: "#eee",
  },
  header: {
    backgroundColor: "#3b6cb7",
    color: "white",
    padding: "10px",
    marginBottom: "60px",
  },
  buttonRow: {
    display: "flex",
    justifyContent: "space-around",
  },
  button: {
    padding: "10px 30px",
    borderRadius: "8px",
    border: "none",
    backgroundColor: "#3b6cb7",
    color: "white",
    cursor: "pointer",
  },
};

export default UserDashboard;
