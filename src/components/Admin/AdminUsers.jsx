import axios from "axios";
import React, { useEffect, useState } from "react";

const AdminUsers = ({ token }) => {
  //hooks= data that updates and changes
  const [users, setUsers] = useState([]); // initially users list is empty
  const [loading, setLoading] = useState(false); //initially it will not load until the data fetches

  //step2: fetch users from the backend
  async function fetchUsers() {
    setLoading(true); // when the fetching starts loading is true
    try {
      //get a response when fetching data
      //client sends a request with your access token- The server authentcates and sends back a response
      const res = await axios.get(
        "https://schoolbackend-kbhx.onrender.com/api/users",
        { headers: { Authorization: `Bearer ${token}` } }
      );
      //update the users state
      setUsers(res.data.users || []);
      console.log(res.data);
    } catch (error) {
      console.log("error fetching users", error);
    } finally {
      setLoading(false); // after fetching is done loading is false
    }
  }
  //we will only fetch data once the component has mounted and the token is valid
  useEffect(() => {
    if (token) {
      fetchUsers();
    }
  }, [token]);

  // we want to pick users from form and send it to our backend
  // admin types at input- we capture that data as admin types=> create a function to send that data to the backend- asios will post the data to the necessary api with our access token- we shall get a response=> in case of an error we will catch it

  // step1: create a hook to capture admin typing data
  // for new user we need users name, email, password and role
  const [newUser, setNewUser] = useState({
    name: "",
    email: "",
    password: "",
    role: "",
  }); // to add new users
  // step2: create a function to handle form submission
  async function createUser(e) {
    e.preventDefault(); // to prevent the default behaviour of the form
    try {
      const res = await axios.post(
        "https://schoolbackend-kbhx.onrender.com/api/users",
        newUser,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      console.log("User added successfully", res.data);
      // reset form
      setNewUser({
        name: "",
        email: "",
        password: "",
        role: "",
      });
      // refetch users
      fetchUsers();
    } catch (error) {
      console.log("error adding user", error);
    }
  }
  // we want to be able to edit or update users
  // to do that we will need to create a function to handle the update
  // we will also need to create a form to capture the updated data
  const [editingUser, setEditingUser] = useState(null); //state to track the user being edited
  // function to handle the update submission
  async function updateUser(e) {
    e.preventDefault();
    if (!editingUser) return;
    try {
       await axios.put(
        `https://schoolbackend-kbhx.onrender.com/api/users/${editingUser._id}`,
        editingUser,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      console.log("User updated successfully");
      setEditingUser(null); // exit editing mode
      fetchUsers(); // refetch users
    } catch (error) {
      console.log("error updating user", error);
    }
  }

  //delete user
  //step1. create a hook to track the user we want to delete
  const[deleteUser, setDeleteUser]= useState(null);
  //step2. when the delete button is clicked we mark the selected user for deletion(hold the user data)
  //create a function to mark the user
  function DeleteUserFn(user){
    setDeleteUser(user);//update the state with the selected user from null
  }
  //step3. send a request to the backend to delete the user
  async function handleDelete() {
    try {
      await axios.delete(
        `https://schoolbackend-kbhx.onrender.com/api/users/${deleteUser._id}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      console.log("User deleted successfully");
      setDeleteUser(null); // exit delete mode
      fetchUsers(); // refetch users
      
    } catch (error) {
      console.log("error deleting user", error);
    }
    
  }


  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
            <h4 className="text-primary">User Management</h4>
            <p className="text-muted">Add, update, and delete users from the system.</p>
        </div>
      </div>

      {/* form to add new users */}
      <div className="card shadow-sm mb-4">
        <div className="card-body">
          <h5 className="card-title mb-3"><i className="fas fa-user-plus me-2 text-primary"></i>Add New User</h5>
          <form
            action=""
            className="justify-content-between align-items-center"
            onSubmit={createUser}
          >
            <div className="row g-3">
              {/* users name */}
              <div className="col-md-3">
                <input
                  type="text"
                  placeholder="Username"
                  className="form-control"
                  required
                  value={newUser.name}
                  onChange={(e) =>
                    setNewUser({ ...newUser, name: e.target.value })
                  }
                />
              </div>
              {/* users email */}
              <div className="col-md-3">
                <input
                  type="email"
                  placeholder="Email"
                  className="form-control"
                  required
                  value={newUser.email}
                  onChange={(e) =>
                    setNewUser({ ...newUser, email: e.target.value })
                  }
                />
              </div>
              {/* users password */}
              <div className="col-md-3">
                <input
                  type="password"
                  placeholder="Password"
                  className="form-control"
                  value={newUser.password}
                  onChange={(e) =>
                    setNewUser({ ...newUser, password: e.target.value })
                  }
                  required
                />
              </div>
              {/* select role */}
              <div className="col-md-2">
                <select
                  className="form-select"
                  value={newUser.role}
                  required
                  onChange={(e) =>
                    setNewUser({ ...newUser, role: e.target.value })
                  }
                >
                  <option value="">Select Role</option>
                  <option value="admin">Admin</option>
                  <option value="user">User</option>
                  <option value="teacher">Teacher</option>
                  <option value="student">Student</option>
                </select>
              </div>

              {/* button to submit */}
              <div className="col-md-1 d-grid">
                <button className="btn btn-primary" type="submit">
                  <i className="fas fa-plus me-1"></i> Add
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
      

      {/* bind users here */}
      <div className="card shadow-sm">
        <div className="card-body">
            <h5 className="card-title mb-3"><i className="fas fa-users me-2 text-primary"></i>Current Users</h5>
            {loading ? (
                <div className="text-center">
                    <div className="spinner-border text-primary" role="status">
                        <span className="visually-hidden">Loading...</span>
                    </div>
                </div>
            ) : users.length > 0 ? (
                <div className="list-group">
                {users.map((user) => (
                    <div key={user._id} className="list-group-item list-group-item-action d-flex justify-content-between align-items-center">
                        <div className="d-flex align-items-center">
                            <i className="fas fa-user-circle fa-2x text-secondary me-3"></i>
                            <div>
                                <strong className="d-block">{user.name}</strong>
                                <small className="text-muted">{user.email}</small>
                            </div>
                        </div>
                        <div className="d-flex align-items-center gap-3">
                            <span className="badge bg-primary-subtle text-primary-emphasis rounded-pill px-3 py-2">{user.role}</span>
                            <button className="btn btn-sm btn-outline-primary" onClick={()=> setEditingUser(user)} title="Edit User">
                                <i className="fas fa-pencil-alt"></i>
                            </button>
                            <button className="btn btn-sm btn-outline-danger" onClick={()=>DeleteUserFn(user)} title="Delete User">
                                <i className="fas fa-trash-alt"></i>
                            </button>
                        </div>
                    </div>
                ))}
                </div>
            ) : (
                <p className="text-center text-muted">No users found.</p>
            )}
        </div>
      </div>

      {/* editing modal */}
      {editingUser && (
        <div className="modal fade show" tabIndex="-1" style={{ display: "block", backgroundColor: "rgba(0,0,0,0.5)" }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">
              {/* Header */}
              <div className="modal-header">
                <h5 className="modal-title"><i className="fas fa-user-edit me-2"></i>Edit User: {editingUser.name}</h5>
                <button type="button" className="btn-close" onClick={() => setEditingUser(null)}></button>
              </div>
              {/* Body */}
              <div className="modal-body">
                <form onSubmit={updateUser}>
                  <div className="mb-3">
                    <label className="form-label">Username</label>
                    <input
                      type="text"
                      className="form-control"
                      value={editingUser.name}
                      onChange={(e) => setEditingUser({ ...editingUser, name: e.target.value })}
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Email</label>
                    <input
                      type="email"
                      className="form-control"
                      value={editingUser.email}
                      onChange={(e) => setEditingUser({ ...editingUser, email: e.target.value })}
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Role</label>
                    <select
                      className="form-select"
                      value={editingUser.role}
                      onChange={(e) => setEditingUser({ ...editingUser, role: e.target.value })}
                    >
                      <option value="admin">Admin</option>
                      <option value="user">User</option>
                      <option value="teacher">Teacher</option>
                      <option value="student">Student</option>
                    </select>
                  </div>
                  <div className="modal-footer pb-0">
                    <button type="button" className="btn btn-secondary" onClick={() => setEditingUser(null)}>Cancel</button>
                    <button type="submit" className="btn btn-success"><i className="fas fa-save me-2"></i>Save Changes</button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      )}
      {/* delete modal */}
      {deleteUser && (
        <div className="modal fade show" style={{ display: "block", backgroundColor: "rgba(0,0,0,0.5)" }} tabIndex="-1" role="dialog">
          <div className="modal-dialog modal-dialog-centered" role="document">
            {/* content=header,body,footer */}
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title text-danger"><i className="fas fa-exclamation-triangle me-2"></i>Confirm Deletion</h5>
                <button className="btn-close" type="button" onClick={()=>setDeleteUser(null)}></button>
              </div>
              <div className="modal-body">
                <p>Are you sure you want to permanently delete this user?</p>
                <div className="bg-light p-3 rounded border">
                    <strong>Name:</strong> {deleteUser.name}<br/>
                    <strong>Email:</strong> {deleteUser.email}
                </div>
              </div>
              {/* footer */}
              <div className="modal-footer">
                <button type="button" className="btn btn-secondary" onClick={()=>setDeleteUser(null)}>Cancel</button>
                <button type="button" className="btn btn-danger" onClick={handleDelete}><i className="fas fa-trash-alt me-2"></i>Yes, Delete</button>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default AdminUsers;
