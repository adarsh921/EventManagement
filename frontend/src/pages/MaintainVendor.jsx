import { useNavigate } from "react-router-dom";

function MaintainVendor() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <div style={styles.container}>
      {/* Top */}
      <div style={styles.topBar}>
        <button style={styles.button}>Home</button>
        <button style={styles.button} onClick={handleLogout}>
          Logout
        </button>
      </div>

      {/* Body */}
      <div style={styles.body}>
        <div style={styles.leftSection}>
          <button style={styles.button}>Membership</button>
          <button style={styles.button}>Vendor Management</button>
        </div>

        <div style={styles.rightSection}>
          <button
            style={styles.button}
            onClick={() => navigate("/admin/add-vendor")}
          >
            Add
          </button>
          <button
            style={styles.button}
            onClick={() => navigate("/admin/update-vendor")}
          >
            Update
          </button>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    width: "80%",
    margin: "50px auto",
    padding: "40px",
    backgroundColor: "#eee",
  },
  topBar: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "40px",
  },
  body: {
    display: "flex",
    justifyContent: "space-between",
  },
  leftSection: {
    display: "flex",
    flexDirection: "column",
    gap: "40px",
  },
  rightSection: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },
  button: {
    padding: "10px 30px",
    border: "2px solid green",
    backgroundColor: "white",
    borderRadius: "6px",
    cursor: "pointer",
  },
};

export default MaintainVendor;
