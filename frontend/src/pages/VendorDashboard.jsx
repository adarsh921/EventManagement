import { useNavigate } from "react-router-dom";

function VendorDashboard() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <div style={styles.wrapper}>
      <div style={styles.container}>
        <div style={styles.welcomeBox}>
          <h2>Welcome Vendor</h2>
        </div>

        <div style={styles.buttonRow}>
          <button style={styles.button}>Your Item</button>
          <button style={styles.button}>Add New Item</button>
          <button style={styles.button}>Transaction</button>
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
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#eee",
  },
  container: {
    width: "80%",
    padding: "60px",
    backgroundColor: "#4f74b7",
    textAlign: "center",
  },
  welcomeBox: {
    backgroundColor: "white",
    padding: "15px",
    marginBottom: "40px",
  },
  buttonRow: {
    display: "flex",
    justifyContent: "space-around",
  },
  button: {
    padding: "10px 25px",
    borderRadius: "8px",
    border: "none",
    backgroundColor: "white",
    cursor: "pointer",
  },
};

export default VendorDashboard;
