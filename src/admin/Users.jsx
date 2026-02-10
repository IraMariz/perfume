import React, { useState } from "react";

function Users() {

  /* ================= DATA ================= */

  const [users, setUsers] = useState([
    { id: 1, name: "Paploy", role: "Admin", status: "Active" },
    { id: 2, name: "Kentoy", role: "Manager", status: "Inactive" },
    { id: 3, name: "Gargar", role: "Staff", status: "Active" },
  ]);

  /* ================= MODAL STATES ================= */

  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);

  const [newUser, setNewUser] = useState({
    name: "",
    role: "",
    status: "Active",
  });

  const [currentUser, setCurrentUser] = useState(null);

  /* ================= FUNCTIONS ================= */

  // Open Add
  const openAdd = () => {
    setNewUser({ name: "", role: "", status: "Active" });
    setShowAddModal(true);
  };

  // Save New User
  const saveNewUser = () => {
    if (!newUser.name || !newUser.role) {
      alert("Please fill all fields");
      return;
    }

    const user = {
      id: users.length + 1,
      ...newUser,
    };

    setUsers([...users, user]);
    setShowAddModal(false);
  };

  // Open Edit
  const openEdit = (user) => {
    setCurrentUser({ ...user });
    setShowEditModal(true);
  };

  // Save Edit
  const saveEdit = () => {
    setUsers(
      users.map((u) =>
        u.id === currentUser.id ? currentUser : u
      )
    );

    setShowEditModal(false);
  };

  // Delete
  const deleteUser = (id) => {
    if (window.confirm("Delete this user?")) {
      setUsers(users.filter((u) => u.id !== id));
    }
  };

  /* ================= STYLES ================= */

  const sectionStyle = {
    padding: "40px",
    minHeight: "100vh",
    fontFamily: "'Playfair Display', serif",

    backgroundImage: `
      linear-gradient(rgba(0,0,0,0.85), rgba(0,0,0,0.85)),
      url('/assets/luxury-perfume.png')
    `,
    backgroundSize: "cover",
    backgroundPosition: "center",

    color: "#f5e6c8",
  };

  const headingStyle = {
    color: "#d4af37",
    fontSize: "3em",
    textAlign: "center",
    marginBottom: "25px",
  };

  const mainBtn = {
    padding: "12px 28px",
    background: "linear-gradient(135deg, #d4af37, #b8962e)",
    border: "none",
    borderRadius: "30px",
    cursor: "pointer",
    fontWeight: "600",
    marginBottom: "30px",
  };

  const tableStyle = {
    width: "100%",
    background: "rgba(0,0,0,0.7)",
    borderRadius: "20px",
    borderCollapse: "collapse",
    overflow: "hidden",
    border: "1px solid rgba(212,175,55,0.3)",
  };

  const thStyle = {
    padding: "15px",
    color: "#d4af37",
    background: "rgba(212,175,55,0.15)",
  };

  const tdStyle = {
    padding: "14px",
    borderBottom: "1px solid rgba(255,255,255,0.08)",
  };

  const actionBtn = (bg) => ({
    padding: "7px 14px",
    marginRight: "8px",
    background: bg,
    border: "none",
    borderRadius: "20px",
    cursor: "pointer",
    fontWeight: "600",
  });

  /* ================= MODAL ================= */

  const modalBg = {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    background: "rgba(0,0,0,0.75)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 1000,
  };

  const modalBox = {
    background: "#0f0f0f",
    padding: "30px",
    borderRadius: "20px",
    width: "350px",
    border: "1px solid gold",
  };

  const inputStyle = {
    width: "100%",
    padding: "10px",
    marginBottom: "15px",
    borderRadius: "10px",
    border: "none",
    outline: "none",
  };

  /* ================= JSX ================= */

  return (
    <div style={sectionStyle}>

      <h1 style={headingStyle}>Perfume Store Members</h1>

      {/* ADD BUTTON */}
      <div style={{ textAlign: "center" }}>
        <button style={mainBtn} onClick={openAdd}>
          + Add Member
        </button>
      </div>

      {/* TABLE */}
      <table style={tableStyle}>

        <thead>
          <tr>
            <th style={thStyle}>ID</th>
            <th style={thStyle}>Name</th>
            <th style={thStyle}>Role</th>
            <th style={thStyle}>Status</th>
            <th style={thStyle}>Action</th>
          </tr>
        </thead>

        <tbody>
          {users.map((user) => (
            <tr key={user.id}>

              <td style={tdStyle}>{user.id}</td>
              <td style={tdStyle}>{user.name}</td>
              <td style={tdStyle}>{user.role}</td>

              <td style={tdStyle}>
                <span
                  style={{
                    padding: "5px 15px",
                    borderRadius: "20px",
                    background:
                      user.status === "Active"
                        ? "gold"
                        : "#666",
                    color: "#000",
                  }}
                >
                  {user.status}
                </span>
              </td>

              <td style={tdStyle}>

                <button
                  style={actionBtn("gold")}
                  onClick={() => openEdit(user)}
                >
                  Edit
                </button>

                <button
                  style={actionBtn("#ff6b6b")}
                  onClick={() => deleteUser(user.id)}
                >
                  Delete
                </button>

              </td>

            </tr>
          ))}
        </tbody>

      </table>

      {/* ========== ADD MODAL ========== */}
      {showAddModal && (

        <div style={modalBg}>
          <div style={modalBox}>

            <h2 style={{ color: "gold", textAlign: "center" }}>
              Add Member
            </h2>

            <input
              style={inputStyle}
              placeholder="Name"
              value={newUser.name}
              onChange={(e) =>
                setNewUser({ ...newUser, name: e.target.value })
              }
            />

            <input
              style={inputStyle}
              placeholder="Role"
              value={newUser.role}
              onChange={(e) =>
                setNewUser({ ...newUser, role: e.target.value })
              }
            />

            <select
              style={inputStyle}
              value={newUser.status}
              onChange={(e) =>
                setNewUser({ ...newUser, status: e.target.value })
              }
            >
              <option>Active</option>
              <option>Inactive</option>
            </select>

            <div style={{ textAlign: "center" }}>

              <button
                style={{ ...mainBtn, marginRight: "10px" }}
                onClick={saveNewUser}
              >
                Save
              </button>

              <button
                style={{
                  ...mainBtn,
                  background: "#555",
                  color: "#fff",
                }}
                onClick={() => setShowAddModal(false)}
              >
                Cancel
              </button>

            </div>

          </div>
        </div>
      )}

      {/* ========== EDIT MODAL ========== */}
      {showEditModal && currentUser && (

        <div style={modalBg}>
          <div style={modalBox}>

            <h2 style={{ color: "gold", textAlign: "center" }}>
              Edit Member
            </h2>

            <input
              style={inputStyle}
              value={currentUser.name}
              onChange={(e) =>
                setCurrentUser({
                  ...currentUser,
                  name: e.target.value,
                })
              }
            />

            <input
              style={inputStyle}
              value={currentUser.role}
              onChange={(e) =>
                setCurrentUser({
                  ...currentUser,
                  role: e.target.value,
                })
              }
            />

            <select
              style={inputStyle}
              value={currentUser.status}
              onChange={(e) =>
                setCurrentUser({
                  ...currentUser,
                  status: e.target.value,
                })
              }
            >
              <option>Active</option>
              <option>Inactive</option>
            </select>

            <div style={{ textAlign: "center" }}>

              <button
                style={{ ...mainBtn, marginRight: "10px" }}
                onClick={saveEdit}
              >
                Update
              </button>

              <button
                style={{
                  ...mainBtn,
                  background: "#555",
                  color: "#fff",
                }}
                onClick={() => setShowEditModal(false)}
              >
                Cancel
              </button>

            </div>

          </div>
        </div>
      )}

    </div>
  );
}

export default Users;
