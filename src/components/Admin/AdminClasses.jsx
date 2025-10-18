import React, { useEffect, useState } from "react";
import axios from "axios";
import "react-toastify/dist/ReactToastify.css";
import { ToastContainer, toast } from "react-toastify";

const AdminClasses = ({ token }) => {
  // Step 1 => Hook to capture form Data
  const [classroom, setClassroom] = useState({
    name: "",
    course: "",
    teacher: "",
  });

  // Step 2 => Fetch all courses
  const [courses, setCourses] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);

  async function fetchCourses() {
    try {
      const response = await axios.get(
        "https://schoolbackend-kbhx.onrender.com/api/courses",
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      console.log("Courses:", response.data);
      setCourses(response.data.courses || []); // safe access
    } catch (error) {
      console.log("Error fetching courses:", error);
      toast.error("Failed to fetch courses");
    }
  }

  // Step 3 => Fetch all users (teachers)
  async function fetchUsers() {
    try {
      const response = await axios.get(
        "https://schoolbackend-kbhx.onrender.com/api/users",
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      console.log("Users:", response.data);
      setUsers(response.data.users || []); // safe access
    } catch (error) {
      console.log("Error fetching users:", error);
      toast.error("Failed to fetch users");
    }
  }

  // Step 4 => Run both fetches on mount
  useEffect(() => {
    fetchCourses();
    fetchUsers();
    fetchClassroom();
  }, [token]);

  // Step 5 => Send the form data to the backend (POST)
  async function createClass(e) {
    e.preventDefault();
    setLoading(true);

    try {
      await axios.post(
        "https://schoolbackend-kbhx.onrender.com/api/classrooms",
        classroom,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      toast.success("Class added successfully! 🎉");
      // Reset form
      setClassroom({ name: "", course: "", teacher: "" });
      fetchClassroom();
    } catch (error) {
      console.error(error);
      toast.error("Failed to add class 😢");
    } finally {
      setLoading(false);
    }
  }

  // fetch classrooms
  const [classroomList, setClassroomList] = useState([]);

  // create a function  to fetch classrooms

  async function fetchClassroom() {
    try {
      const response = await axios.get(
        "https://schoolbackend-kbhx.onrender.com/api/classrooms",
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      console.log(response.data.classrooms);
      setClassroomList(response.data.classrooms);

      toast.success("Classes fetched successfully");

      // fetchClassroom(); // Removed to prevent infinite recursion
    } catch (error) {
      toast.error("Failed to load classes");
    }
  }

  //  Add student to a class
  //Step 1 Create a hook to select the class you want to add the student
  const [selectedClass, setSelectedclass] = useState(null);

  // filter student from all users
    const students = users.filter((user) => user.role === "student");
  // Select the students to be added to class
  const[selectedStudents, setSelectedStudents]= useState([null])

  // Function that picks the selected students and posts to the backend
  async function addStudentToClass(e){
    e.preventDefault();
    try {
      const response = await axios.post(
        `https://schoolbackend-kbhx.onrender.com/api/classrooms/${selectedClass._id}/add-student`,
        { studentId: selectedStudents},
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      console.log("Student added:", response.data);
      toast.success("Student added to class successfully");
      //close modal
      setSelectedclass(null);
      // fetch classrooms
      fetchClassroom();
    } catch (error) {
      toast.error("Failed to add student to class");

    }
    
  }
 

  // view class details
  //create a hook to hold the class to be viewed`
  const [viewClass, setViewClass] = useState(null);

  //create a function to remove student from class
  async function removeStudent(classID, studentID) {
    try {
      axios.post(
        `https://schoolbackend-kbhx.onrender.com/api/classrooms/${classID}/remove-student`,
        { studentId: studentID },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      toast.success("Student removed successfully");
      // refresh class details
      fetchClassroom();
      // clears the list after removing student
      
      setViewClass((previousClass)=>(
        {
          ...previousClass, students: previousClass.students.filter((student) => student._id !== studentID)
        }
      ));
    } catch (error) {
      toast.error("Failed to remove student");
    }

  }
  //edit class hooks
  const [editClass, setEditClass] = useState(null);
  async function updateClass(e){
  e.preventDefault();
  if (!editClass) return;
  try {
    await axios.put(`https://schoolbackend-kbhx.onrender.com/api/classrooms/${editClass._id}`, editClass
      ,{ headers: {Authorization: `Bearer ${token}`}}
    )
    console.log("class updated successfully");
    toast.success("Class Updated successfully")
    //reset editClass to null after updating
    setEditClass(null)
    //refetch classes to reflect changes
    fetchClassroom()
    toast.success("Class updated successfully")
  } catch (error) {
    console.log("error updating class", error);
    toast.error("Failed to update class")
  }
}
// delete class function
const[deleteClass, setDeleteClass] = useState(null)
function deletefn(classroom){
  setDeleteClass(classroom)
}
async function deleteClassFunc(classId){
  if(!classId) return;
  try {
    await axios.delete(`https://schoolbackend-kbhx.onrender.com/api/classrooms/${classId}`,
    { headers: {Authorization: `Bearer ${token}`}}
    )
    toast.success("Class deleted successfully");
    setDeleteClass(null);
    fetchClassroom();
  } catch (error) {
    console.log("error deleting class", error);
    toast.error("Failed to delete class");
  }
}

  return (
    <div className="card shadow-lg border-0 rounded-4 mb-4">
      <div className="card-body p-5">
        <h5 className="text-primary mb-2 fw-bold">Classroom Management</h5>
        <p className="text-muted mb-4">
          Create, Read, Update, Delete Classes & Add Students to classes
        </p>

        {/* Form to create a class */}
        <form onSubmit={createClass}>
          <div className="mb-3">
            <label className="form-label fw-semibold">Classroom Name:</label>
            <input
              type="text"
              className="form-control"
              placeholder="Enter Class Name"
              value={classroom.name}
              onChange={(e) =>
                setClassroom({ ...classroom, name: e.target.value })
              }
              required
            />
          </div>

          {/* Course Dropdown */}
          <div className="mb-3">
            <label className="form-label fw-semibold">Courses:</label>
            <select
              className="form-select"
              value={classroom.course}
              onChange={(e) =>
                setClassroom({ ...classroom, course: e.target.value })
              }
              required
            >
              <option value="">Select Course</option>
              {courses.map((course) => (
                <option value={course._id} key={course._id}>
                  {course.name}
                </option>
              ))}
            </select>
          </div>

          {/* Teacher Dropdown */}
          <div className="mb-3">
            <label className="form-label fw-semibold">Select Teacher:</label>
            <select
              className="form-select"
              value={classroom.teacher}
              onChange={(e) =>
                setClassroom({ ...classroom, teacher: e.target.value })
              }
              required
            >
              <option value="">Select Teacher</option>
              {users
                .filter((user) => user.role === "teacher")
                .map((teacher) => (
                  <option value={teacher._id} key={teacher._id}>
                    {teacher.name}
                  </option>
                ))}
            </select>
          </div>

          <div className="text-end">
            <button
              className="btn btn-primary mb-3 rounded-pill"
              type="submit"
              disabled={loading}
            >
              {loading ? "Adding..." : "Add Class"}
            </button>
          </div>
        </form>

        <ToastContainer position="top-left" autoClose={2000} />
      </div>{" "}
      {/* Fixed the closing div tag here */}
      <div>
        <h4 className="fw-semibold text-center mt-2 mb-5 text-muted">
          {" "}
          Available classes
        </h4>

        <div className="row g-4">
          {classroomList.map((cls) => (
            <div className="col-md-4 mt-3" key={cls._id || cls.id}>
              <div className="card h-100 shadow-sm border-0 rounded px-5 py-3">
                <h5 className=" mb-2 ">
                  {" "}
                  <span> Class:</span>{" "}
                  <span className="text-primary fw-semibold ">{cls.name} </span>{" "}
                </h5>
                <h5>
                  {" "}
                  <span>Course:</span>{" "}
                  <span className="fs-6 fw-semibold">
                    "{cls.course?.name || "NO course assigned"}"
                  </span>{" "}
                </h5>
                <div>
                  {cls.teacher ? (
                    <span className=" badge bg-success text-light rounded">
                      {cls.teacher.name}
                    </span>
                  ) : (
                    <span className=" badge bg-warning text-dark rounded">
                      No teacher assigned
                    </span>
                  )}
                </div>
                <div className="badge bg-info rounded mt-2 w-25">
                  <span className="">{cls.students?.length || 0} students</span>
                </div>
                <div className="d-flex gap-2 mt-4 mb-4">
                  <button
                    className="btn btn-outline-secondary btn-sm rounded"
                    onClick={() => setSelectedclass(cls)}
                  >
                    Add students
                  </button>
                  <button className="btn btn-outline-success btn-sm rounded"
                  onClick={() => setViewClass(cls)}
                  >
                    View
                  </button>
                  <button className="btn btn-outline-info btn-sm rounded" onClick={()=> setEditClass({ ...cls, course: cls.course?._id || cls.course, teacher: cls.teacher?._id || cls.teacher })}>
                    Edit
                  </button>
                  <button className="btn btn-outline-danger btn-sm rounded" onClick={()=> deletefn(cls)}>
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* modal for adding student  */}
      {selectedClass && (
        <div className="modal show fade d-block" tabIndex="-1">
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content " style={{
              backgroundColor: "#e5e7ebff"
            }}>
              {/* form with a select option*/}

              <div className="modal-header">
                <h5 className="modal-title">
                  {" "}
                  <span className="text-center text-dark">Add student to</span>{" "}
                  <b className="text-danger"> {selectedClass.name}</b>{" "}
                </h5>

                <button className="btn-close " onClick={()=>setSelectedclass(null)} style={{
                  color: "white"
                  
                }}></button>
              </div>
              <div className="modal-body">
                <form action="" onSubmit={addStudentToClass}>
                  <select name="" id="" className="form-select" value={selectedStudents} onChange={(e) => setSelectedStudents(e.target.value)}>
                    <option value="">Select Student </option>
                    {/* here we map all the students in the system */}
                    {students.map((student) => (
                      <option value={student._id} key={student._id}> {student.name}</option>
                    ))}
                    
                  </select>

                  <div className=" text-end">
                    <button className="btn btn-primary mt-3"> Add student </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* modal for viewing class details  */}
      {viewClass && (
        <div className="modal fade show d-block" tabIndex="-1" style={
          {background:"rgba(0,0,0,0.5)"}
        }> 
        <div className="modal-dialog modal-dialog-centered modal-lg">
          {/* content header, body and footer */}
          <div className="modal-content rounded shadow-lg border-0">
            {/* header */}
            <div className="modal-header bg-primary text-white">
                <h5 className="modal-title text-center w-100 fw-semibold">Class details</h5>
                <button className="btn-close btn-close-white" onClick={() => setViewClass(null)}></button>
            </div>
            {/* modal body */}
            <div className="modal-body px-5 py-4">
              <div className="mb-3">
                <p>
                  <strong>Name: {viewClass.name}</strong>
                </p>
                <p>
                  <strong>Course taught:</strong> {viewClass.course?.name || "No course assigned"}

                </p>
                <p>
                  <strong>Teacher:</strong> {viewClass.teacher?.name || "No teacher assigned"}

                </p>
                {/* students */}
                <hr />
                <h5 className="text-center fw-bold mb-3">Students enrolled</h5>
                {/* conditional rendering- if there are students show details if not no students enrolled */}
                {viewClass.students && viewClass.students.length > 0 ?(
                  <div>
                    <ul className="list-group list-group-flush">
                      {viewClass.students.map((student,index) => (
                      <li key={index} className="list-group-item d-flex justify-content-between align-items-center rounded-3 mb-2">
                       <strong>{student.name}</strong>
                        <small> {student.email}</small>
                        <button className="btn btn-sm btn-outline-danger" onClick={() => {
                          removeStudent(viewClass._id, student._id);
                        }}>
                          <span className="fa-solid fa-user-minus"></span>
                        </button>
                      </li>
                    ))}
                    </ul>
                  </div>
                ):(
                  <div>
                    <p className="text-center">No students enrolled</p>
                  </div>
                )}
              </div>
              {/* modal footer */}
              <div className="modal-footer border-0 d-flex justify-content-center">
                <button className="btn btn-secondary rounded-pill" onClick={()=> setViewClass(null)}>
                  Close
                </button>
              </div>
            </div>
            
          </div>
        </div>

        </div>
      )}
      {/* edit modal */}
        {editClass && (
          <div className='modal fade show' role="dialog" aria-modal="true" tabIndex="-1" style={{ display:'block', backgroundColor: "rgba(0,0,0,0.5)"}} onClick={(e)=>{ if(e.target === e.currentTarget) setEditClass(null); }}>
            <div className='modal-dialog modal-dialog-centered'>
              <div className='modal-content border-0 rounded-4 shadow-lg'>
                <div className='modal-header border-0'>
                  <h5 id="editCourseTitle" className='modal-title fw-bold'><i className="fas fa-pen-to-square me-2 text-primary"></i>Edit Classroom</h5>
                  <button type='button' className='btn-close' aria-label='Close' onClick={() => setEditClass(null)}></button>
                </div>
                <div className='modal-body pt-0'>
                  <form onSubmit={updateClass}>
                    <div className='mb-3'>
                      <label htmlFor='courseName' className='form-label fw-semibold'>Class Name</label>
                      <input type='text' className='form-control border-0 rounded-3 shadow-sm' id='courseName' value={editClass.name} onChange={(e) => setEditClass({ ...editClass, name: e.target.value })} />
                    </div>
                   <div className="mb-3">
            <label className="form-label fw-semibold">Courses:</label>
            <select
              className="form-select"
              value={editClass.course}
              onChange={(e) =>
                setEditClass({ ...editClass, course: e.target.value })
              }
              required
            >
              <option value="">Select Course</option>
              {courses.map((course) => (
                <option value={course._id} key={course._id}>
                  {course.name}
                </option>
              ))}
            </select>
          </div>
                    <div className='mb-3'>
                      <label htmlFor='courseTeacher' className='form-label fw-semibold'>Assign Teacher</label>
                      <select 
                        className='form-select border-0 rounded-3 shadow-sm' 
                        id='courseTeacher' 
                        value={editClass.teacher} 
                        onChange={(e) => setEditClass({ ...editClass, teacher: e.target.value})}>
                        <option value="" className='text-muted'>Select Teacher</option>
                        {users
                .filter((user) => user.role === "teacher")
                .map((teacher) => (
                  <option value={teacher._id} key={teacher._id}>
                    {teacher.name}
                  </option>
                ))}
                      </select>
                    </div>
                    <div className='modal-footer border-0 pt-0'>
                      <button type='button' className='btn btn-light rounded-pill' onClick={() => setEditClass(null)}>Cancel</button>
                      <button type='submit' className='btn rounded-pill px-4 fw-semibold' style={{background:'linear-gradient(135deg, var(--primary-color) 0%, var(--secondary-color) 100%)', border:'none', color:'#fff'}}>Save Changes</button>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        )}
        {deleteClass && (
        <div className="modal fade show" role="dialog" aria-modal="true" aria-labelledby="deleteCourseTitle" style={{ display: "block", backgroundColor: "rgba(0,0,0,0.5)" }} tabIndex="-1" onClick={(e)=>{ if(e.target === e.currentTarget) setDeleteClass(null); }}>
          <div className="modal-dialog modal-dialog-centered" role="document">
            {/* content=header,body,footer */}
            <div className="modal-content border-0 rounded-4 shadow-lg">
              <div className="modal-header border-0">
                <h5 id="deleteCourseTitle" className="modal-title text-danger fw-bold"><i className="fas fa-exclamation-triangle me-2"></i>Confirm Deletion</h5>
                <button className="btn-close" type="button" aria-label="Close" onClick={()=>setDeleteClass(null)}></button>
              </div>
              <div className="modal-body pt-0">
                <p>Are you sure you want to permanently delete this course?</p>
                <div className="bg-light p-3 rounded border">
                    <strong>Course:</strong> {deleteClass.name}
                </div>
              </div>
              {/* footer */}
              <div className="modal-footer border-0">
                <button type="button" className="btn btn-light rounded-pill" onClick={()=>setDeleteClass(null)}>Cancel</button>
                <button type="button" className="btn rounded-pill px-4 fw-semibold" style={{background:'linear-gradient(135deg, var(--primary-color) 0%, var(--secondary-color) 100%)', border:'none', color:'#fff'}} onClick={()=> deleteClassFunc(deleteClass._id)}><i className="fas fa-trash-alt me-2"></i>Yes, Delete</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminClasses;