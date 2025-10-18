import axios from 'axios';
import React, { useEffect, useState } from 'react'
import 'react-toastify/dist/ReactToastify.css'
import { ToastContainer,toast } from 'react-toastify';

const AdminCourses = ({token}) => {
  //step 1- create a hook to capture users data as they type
  const [newCourse, setNewCourse]= useState({
    name: "",
    description: "",
    teacher: ""
  })
  // UI loading states
  const [submitLoading, setSubmitLoading] = useState(false);

  //step2- create a function to post data to backend
//call function at the form to submit
  async function createCourse(e) {
    //prevent default behaviour of form
    e.preventDefault();
    setSubmitLoading(true);
    try {
      await axios.post('https://schoolbackend-kbhx.onrender.com/api/courses', newCourse, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      })
      //reset form
      setNewCourse({name:"", description:"",teacher:""})
      toast.success("Course added successfully")
      // refresh list
      fetchCourses();
    } catch (error) {
      console.log("error submitting form", error);
      toast.error("Failed to add course")
    } finally {
      setSubmitLoading(false);
    }
  }

  //auto select a teacher from the users
  //fetch all users filter where the users role==="teacher"
  //Map the teschers at the option element

  //hook to store the users fetched
  const[users, setUsers]= useState([])

  async function fetchUsers(){
    try {
      const response= await axios.get('https://schoolbackend-kbhx.onrender.com/api/users', { headers: {Authorization: `Bearer ${token}`}})
     //save users data at the users hook
     setUsers(response.data.users)
      console.log(response.data.users);
      
    } catch (error) {
      console.log("error fetching users", error);
      
    }
    
  }
  useEffect(()=>{
    fetchUsers()
  }, [token])
  //filter users to get only teachers
        const teachers= users.filter((user)=> user.role==="teacher")
        console.log(teachers);


    // hook to store fetched data
  const[courses,setCourses]=useState([])
  const [coursesLoading, setCoursesLoading] = useState(false)
    //create a function to fetch courses from backend
    async function fetchCourses(){
      setCoursesLoading(true)
      try {
        const response= await axios.get('https://schoolbackend-kbhx.onrender.com/api/courses', { headers: {Authorization: `Bearer ${token}`}})
        setCourses(response.data.courses)
      } catch (error) {
        console.log("error fetching courses", error);
        toast.error("Failed to fetch courses")
      } finally {
        setCoursesLoading(false)
      }
    }
    useEffect(()=>{
    fetchCourses()
  }, [token])

//step1- create hook to track course being edited
const[editCourse, setEditCourse]= useState(null)// initially no course is being edited

// Close modal with ESC key
useEffect(() => {
  function onKey(e){ if(e.key === 'Escape') setEditCourse(null); }
  if (editCourse) window.addEventListener('keydown', onKey);
  return () => window.removeEventListener('keydown', onKey);
}, [editCourse]);

// step2- create a function to handle edit button click
async function updateCourse(e){
  e.preventDefault();
  if (!editCourse) return;
  try {
    await axios.put(`https://schoolbackend-kbhx.onrender.com/api/courses/${editCourse._id}`, editCourse 
      ,{ headers: {Authorization: `Bearer ${token}`}}
    )
    console.log("course updated successfully");
    toast.success("Course Updated successfully")
    //reset editCourse to null after updating
    setEditCourse(null)
    //refetch courses to reflect changes
    fetchCourses()
    toast.success("Course updated successfully")
  } catch (error) {
    console.log("error updating course", error);
    toast.error("Failed to update course")
  }
}
// delete course functionality
const [deleteCourse, setDeleteCourse]=useState(null)// initially no course is being deleted

function DeleteCourseFn(course){
    setDeleteCourse(course);//update the state with the selected course from null
  }
async function handleDeleteCourse(){
    try {
      await axios.delete(
        `https://schoolbackend-kbhx.onrender.com/api/courses/${deleteCourse._id}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      console.log("Course deleted successfully");
      setDeleteCourse(null); // exit delete mode
      fetchCourses(); // refetch courses
      
    } catch (error) {
      console.log("error deleting course", error);
    }
}

  return (
    <div className='py-3'>
      <div className='card shadow-lg border-0 rounded-4 mb-4' style={{background:'rgba(255, 255, 255, 0.95)', backdropFilter:'blur(8px)'}}>
        <div className='card-body p-4'>
          <div className='d-flex justify-content-between align-items-center mb-3'>
            <div>
              <h4 className='fw-bold text-primary mb-1'><i className="fas fa-book-open me-2"></i>Course Management</h4>
              <p className='text-muted mb-0'>Easily create, manage, and update all courses here</p>
            </div>
          </div>

            {/* form */}
        <form action="" onSubmit={createCourse}>
          {/* Name */}
          <div className='mb-3 '>
            <label htmlFor="" className='form-label fw-semibold'>Course Name</label>
            <input type="text" placeholder="Enter Course Name" className='form-control border-0 rounded-3 shadow-sm' style={{padding:'12px 14px'}} value={newCourse.name} 
            onChange={(e)=>setNewCourse({...newCourse, name:e.target.value})} />

          </div>
          {/* Description */}
          <div className='mb-3'>
            <label htmlFor=""className='form-label fw-semibold'>Course Description</label>
            <textarea className='form-control border-0 rounded-3 shadow-sm' style={{minHeight:'110px'}} placeholder='Enter Course Description' value={newCourse.description}
            onChange={(e)=>setNewCourse({...newCourse, description:e.target.value})}></textarea>
          </div>
          {/* autopick lecturers backend */}
          {/* dropdown to select teachers */}
          <div className='mb-3'>
            <label htmlFor="" className='form-label fw-semibold'>Assign Teacher to Course</label>
            <select className='form-select border-0 rounded-3 shadow-sm' value={newCourse.teacher} onChange={(e)=>setNewCourse({...newCourse, teacher:e.target.value})}>
              <option value="" className='text-muted'>Select Teacher</option>
              {/* map teachers to options*/}
              {teachers.map((teacher)=>(
                <option key={teacher._id} value={teacher._id}>{teacher.name}</option>
              ))}
            </select>
          </div>
          <div className='text-end'>
            <button type='submit' className='btn rounded-pill px-4 fw-semibold' disabled={submitLoading} style={{background:'linear-gradient(135deg, var(--primary-color) 0%, var(--secondary-color) 100%)', border:'none'}}>
              {submitLoading ? (
                <><span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>Saving...</>
              ) : (
                <><i className="fas fa-plus me-1"></i>Add Course</>
              )}
            </button>
          </div>
        </form>
        <ToastContainer position='top-right' autoClose={3000} />
        </div>
      </div>
        {/* bind courses here */}
        <h4 className='fw-semibold text-center mx-5 '>Available Courses</h4>
        {/* three cards for medium screens 12/3=4- each card=col md 4 */}
        {coursesLoading ? (
          <div className='d-flex justify-content-center align-items-center py-5'>
            <div className='spinner-border text-primary' role='status'>
              <span className='visually-hidden'>Loading...</span>
            </div>
          </div>
        ) : (
        <div className='row g-4'>
          {courses.map((course)=>(
            <div className='col-md-4' key={course._id}>
              <div className='card h-100 shadow-sm border-0 rounded-4'>
                <div className='card-body'>
                  <h5 className='text-primary fw-bold mb-2'>{course.name}</h5>
                  <p className='text-muted small mb-3'>{course.description || "No Description"}</p>
                  <span className={`badge ${course.teacher ? "bg-success" : "bg-warning text-dark"} rounded-pill mb-3`}>{course.teacher ? course.teacher.name : "Unassigned"}</span>
                  <div className='card-footer bg-transparent border-0 text-end'>
                    {/* edit button */}
                    <button className='btn btn-outline-info rounded-pill me-2 ' onClick={()=> setEditCourse(course)} >Edit</button>
                    {/* delete button */}
                    <button className='btn btn-outline-danger rounded-pill' onClick={()=>DeleteCourseFn(course)} >Delete</button>

                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        )}
        {/* edit modal */}
        {editCourse && (
          <div className='modal fade show' role="dialog" aria-modal="true" aria-labelledby="editCourseTitle" tabIndex="-1" style={{ display:'block', backgroundColor: "rgba(0,0,0,0.5)"}} onClick={(e)=>{ if(e.target === e.currentTarget) setEditCourse(null); }}>
            <div className='modal-dialog modal-dialog-centered'>
              <div className='modal-content border-0 rounded-4 shadow-lg'>
                <div className='modal-header border-0'>
                  <h5 id="editCourseTitle" className='modal-title fw-bold'><i className="fas fa-pen-to-square me-2 text-primary"></i>Edit Course</h5>
                  <button type='button' className='btn-close' aria-label='Close' onClick={() => setEditCourse(null)}></button>
                </div>
                <div className='modal-body pt-0'>
                  <form onSubmit={updateCourse}>
                    <div className='mb-3'>
                      <label htmlFor='courseName' className='form-label fw-semibold'>Course Name</label>
                      <input type='text' className='form-control border-0 rounded-3 shadow-sm' id='courseName' value={editCourse.name} onChange={(e) => setEditCourse({ ...editCourse, name: e.target.value })} />
                    </div>
                    <div className='mb-3'>
                      <label htmlFor='courseDescription' className='form-label fw-semibold'>Course Description</label>
                      <textarea className='form-control border-0 rounded-3 shadow-sm' id='courseDescription' style={{minHeight:'110px'}} value={editCourse.description} onChange={(e) => setEditCourse({ ...editCourse, description: e.target.value })}></textarea>
                    </div>
                    <div className='mb-3'>
                      <label htmlFor='courseTeacher' className='form-label fw-semibold'>Assign Teacher</label>
                      <select 
                        className='form-select border-0 rounded-3 shadow-sm' 
                        id='courseTeacher' 
                        value={editCourse.teacher} 
                        onChange={(e) => setEditCourse({ ...editCourse, teacher: e.target.value})}>
                        <option value="" className='text-muted'>Select Teacher</option>
                        {teachers.map((teacher) => (
                          <option key={teacher._id} value={teacher._id}>{teacher.name}</option>
                        ))}
                      </select>
                    </div>
                    <div className='modal-footer border-0 pt-0'>
                      <button type='button' className='btn btn-light rounded-pill' onClick={() => setEditCourse(null)}>Cancel</button>
                      <button type='submit' className='btn rounded-pill px-4 fw-semibold' style={{background:'linear-gradient(135deg, var(--primary-color) 0%, var(--secondary-color) 100%)', border:'none', color:'#fff'}}>Save Changes</button>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        )}
        {/* delete modal */}
      {deleteCourse && (
        <div className="modal fade show" role="dialog" aria-modal="true" aria-labelledby="deleteCourseTitle" style={{ display: "block", backgroundColor: "rgba(0,0,0,0.5)" }} tabIndex="-1" onClick={(e)=>{ if(e.target === e.currentTarget) setDeleteCourse(null); }}>
          <div className="modal-dialog modal-dialog-centered" role="document">
            {/* content=header,body,footer */}
            <div className="modal-content border-0 rounded-4 shadow-lg">
              <div className="modal-header border-0">
                <h5 id="deleteCourseTitle" className="modal-title text-danger fw-bold"><i className="fas fa-exclamation-triangle me-2"></i>Confirm Deletion</h5>
                <button className="btn-close" type="button" aria-label="Close" onClick={()=>setDeleteCourse(null)}></button>
              </div>
              <div className="modal-body pt-0">
                <p>Are you sure you want to permanently delete this course?</p>
                <div className="bg-light p-3 rounded border">
                    <strong>Course:</strong> {deleteCourse.name}
                </div>
              </div>
              {/* footer */}
              <div className="modal-footer border-0">
                <button type="button" className="btn btn-light rounded-pill" onClick={()=>setDeleteCourse(null)}>Cancel</button>
                <button type="button" className="btn rounded-pill px-4 fw-semibold" style={{background:'linear-gradient(135deg, var(--primary-color) 0%, var(--secondary-color) 100%)', border:'none', color:'#fff'}} onClick={handleDeleteCourse}><i className="fas fa-trash-alt me-2"></i>Yes, Delete</button>
              </div>
            </div>
          </div>
        </div>
      )}
      </div>
  )
}

export default AdminCourses
