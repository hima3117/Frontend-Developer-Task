import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState("");
  const [profile, setProfile] = useState(null);
  const [search, setSearch] = useState("");

  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const fetchTasks = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/tasks", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setTasks(res.data);
    } catch (error) {
      console.error("Error fetching tasks:", error);
    }
  };

  const fetchProfile = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/auth/profile", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setProfile(res.data);
    } catch (error) {
      console.error("Error fetching profile:", error);
    }
  };

  useEffect(() => {
    fetchTasks();
    fetchProfile();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const addTask = async () => {
    if (!newTask.trim()) return;

    try {
      await axios.post(
        "http://localhost:5000/api/tasks",
        { title: newTask },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setNewTask("");
      fetchTasks();
    } catch (error) {
      console.error("Error adding task:", error);
    }
  };

  const deleteTask = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/tasks/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchTasks();
    } catch (error) {
      console.error("Error deleting task:", error);
    }
  };

  const startEdit = (task) => {
    setEditingId(task._id);
    setEditText(task.title);
  };

  const saveEdit = async (id) => {
    if (!editText.trim()) return;

    try {
      await axios.put(
        `http://localhost:5000/api/tasks/${id}`,
        { title: editText },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setEditingId(null);
      setEditText("");
      fetchTasks();
    } catch (error) {
      console.error("Error updating task:", error);
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login", { replace: true });
  };

  const filteredTasks = tasks.filter((task) =>
    (task.title || "").toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={styles.page}>

      {/*  TOP NAVBAR (FULL WIDTH) */}
      <div style={styles.navbar}>
        <div style={styles.navInner}>
          <h2 style={styles.logo}>Task Dashboard</h2>

          <div style={styles.navRight}>
            {profile && <div style={styles.profileChip}> {profile.name}</div>}

            <button style={styles.logoutBtn} onClick={logout}>
              Logout
            </button>
          </div>
        </div>
      </div>

      {/*  CONTENT BELOW NAVBAR */}
      <div style={styles.content}>
        <div style={styles.contentCard}>
          {/* INPUT */}
          <div style={styles.inputSection}>
            <input
              type="text"
              placeholder="Enter new task..."
              value={newTask}
              onChange={(e) => setNewTask(e.target.value)}
              style={styles.input}
            />

            <input
              type="text"
              placeholder="Search task..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={styles.input}
            />

            <button onClick={addTask} style={styles.addBtn}>
              Add
            </button>
          </div>

          {/* TASK LIST */}
          <ul style={styles.taskList}>
            {filteredTasks.map((task) => (
              <li key={task._id} style={styles.taskItem}>
                {editingId === task._id ? (
                  <>
                    <input
                      value={editText}
                      onChange={(e) => setEditText(e.target.value)}
                      style={styles.input}
                    />
                    <button
                      onClick={() => saveEdit(task._id)}
                      style={styles.saveBtn}
                    >
                      Save
                    </button>
                  </>
                ) : (
                  <>
                    <span>{task.title}</span>
                    <div>
                      <button
                        onClick={() => startEdit(task)}
                        style={styles.editBtn}
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => deleteTask(task._id)}
                        style={styles.deleteBtn}
                      >
                        Delete
                      </button>
                    </div>
                  </>
                )}
              </li>
            ))}
          </ul>

          {filteredTasks.length === 0 && (
            <p style={{ marginTop: 10, opacity: 0.7 }}>
              No tasks found.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #66eab7, #a24b8f)",
  },

  //  NAVBAR //
  navbar: {
    width: "100%",
    background: "rgba(255,255,255,0.15)",
    backdropFilter: "blur(10px)",
    padding: "16px 0",
    position: "sticky",
    top: 0,
    zIndex: 10,
  },
  navInner: {
    width: "min(1100px, 92%)",
    margin: "0 auto",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  logo: {
    margin: 0,
    color: "#fff",
    fontWeight: 700,
  },
  navRight: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
  },
  profileChip: {
    background: "rgba(255,255,255,0.9)",
    padding: "8px 14px",
    borderRadius: "999px",
    fontSize: "14px",
    fontWeight: 600,
  },
  logoutBtn: {
    background: "#ff4d4d",
    border: "none",
    padding: "10px 14px",
    color: "#fff",
    borderRadius: "10px",
    cursor: "pointer",
    fontWeight: 600,
  },

  //  CONTENT
  content: {
    width: "min(1100px, 92%)",
    margin: "24px auto",
  },
  contentCard: {
    width: "100%",
    background: "#fff",
    padding: "22px",
    borderRadius: "14px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.2)",
  },

  inputSection: {
    display: "flex",
    gap: "12px",
    marginBottom: "18px",
    flexWrap: "wrap", //  mobile friendly
  },
  input: {
    flex: 1,
    minWidth: "220px",
    padding: "12px",
    borderRadius: "10px",
    border: "1px solid #ccc",
  },
  addBtn: {
    background: "#667eea",
    border: "none",
    padding: "12px 18px",
    color: "#fff",
    borderRadius: "10px",
    cursor: "pointer",
    fontWeight: 600,
  },

  taskList: {
    listStyle: "none",
    padding: 0,
    margin: 0,
  },
  taskItem: {
    background: "#f4f4f4",
    padding: "14px",
    borderRadius: "12px",
    marginBottom: "12px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "10px",
  },
  editBtn: {
    marginRight: "8px",
    background: "#ffa500",
    border: "none",
    padding: "8px 12px",
    color: "#fff",
    borderRadius: "10px",
    cursor: "pointer",
    fontWeight: 600,
  },
  deleteBtn: {
    background: "#ff4d4d",
    border: "none",
    padding: "8px 12px",
    color: "#fff",
    borderRadius: "10px",
    cursor: "pointer",
    fontWeight: 600,
  },
  saveBtn: {
    background: "green",
    border: "none",
    padding: "8px 12px",
    color: "#fff",
    borderRadius: "10px",
    cursor: "pointer",
    fontWeight: 600,
  },
};

export default Dashboard;