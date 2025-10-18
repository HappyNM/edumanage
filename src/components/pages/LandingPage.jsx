import React from "react";
import { Link } from "react-router-dom";


const LandingPage = () => {
  return (
    <div>
      {/* Navigation bar-Primary color, hide on small screens and show a hamburger, it will show all the navlinks in big screens */}
      <nav
        className="navbar navbar-expand-lg navbar-dark"
        style={{ backgroundColor: "var(--primary-color)" }}
      >
        <div className="container ">
          <Link className="navbar-brand" to="/">
            <i className="fas fa-graduation-cap me-2"></i>EduManage
          </Link>
          {/* humburger menu button */}
          <button
            type="button"
            className="navbar-toggler"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          {/* collapsible content(navLinks) */}
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto">
                <li className="nav-item"><a className="nav-link" href="#about">About</a></li>
                <li className="nav-item"><a className="nav-link" href="#features">Features</a></li>
                <li className="nav-item"><a className="nav-link" href="#login">Login</a></li>
                <li className="nav-item"><a className="nav-link" href="#contact">Contact</a></li>                
            </ul>
          </div>
        </div>
      </nav>
        {/* Hero section */}
        <section className="hero-section">
          <div className="container">
            <div className="row">
              <div className="col-md-8 mx-auto my-4">
                <h1 className="display-4 mb-4">Welcome to Edumanage</h1>
                <p className="lead mb-5">Lorem ipsum, dolor sit amet consectetur adipisicing elit. Dicta voluptate, corporis similique recusandae expedita libero eius accusamus debitis qui, repellat odit aliquam enim aut, eveniet sunt sapiente quia ipsa harum. Lorem ipsum dolor sit amet consectetur adipisicing elit. Dicta reiciendis iure animi quaerat ullam, ducimus, quibusdam natus voluptatem enim corrupti, tempore provident esse iusto. Similique accusamus ex quidem eos id!</p>
                {/* two buttons- get started, learn more */}
                {/* get started takesus to the login */}
                <Link to='/login' className="btn btn-light btn-lg btn-outline-dark me-3">Get Started</Link>
                <a href="#features" className="btn btn-outline-light btn-lg">Learn More</a>
              </div>
            </div>
          </div>
        </section>
        {/* about us */}
        {/* two parts text-image col- md-6*/}
        <section id="about" className="py-4">
          <div className="container">
            <div className="row align-items-center">
              {/* first split */}
              <div className="col-md-6 mb-4">
                <h2 className="text-center">About Us</h2>
                <p className="lead">Lorem ipsum dolor sit amet consectetur adipisicing elit. Possimus magni debitis eum doloremque alias saepe ex voluptas eaque blanditiis laboriosam aliquam nobis qui at, quibusdam amet tempora harum voluptates quaerat.</p>
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Illo, repellat nulla. Quisquam voluptas aliquid repudiandae porro consequatur velit illum, aliquam tempore nobis consequuntur repellat, accusamus dolorum natus delectus odit vero!</p>
                {/* achievements */}
                <ul className="list-unstyled">
                  <li className="mb-2"><i className="fas fa-check text-success"></i>Award Winning Academic Progress</li>
                  <li className="mb-2"><i className="fas fa-check text-success"></i>Experienced dedicated faculties</li>
                  <li className="mb-2"><i className="fas fa-check text-success"></i>Mordern Facility</li>
                  <li className="mb-2"><i className="fas fa-check text-success"></i>Strong community</li>
                </ul>

              </div>
              {/* second split */}
              <div className="col-md-6 text-center"><img src="sch.jpg" className="img-fluid rounded shadow" alt="" /></div>
            </div>
          </div>
        </section>
        {/* features section */}
        {/* three cards col-md-4*3 */}
        <section id="features" className="py-5">
          <div className="container">
            <div className="row text-center">
              <h2 className="mb-4">Features</h2>
              {/* first split */}
              <div className="col-md-4 mb-4">
                <div className="card shadow p-4">
                  <i className="fas fa-user-graduate fa-3x text-primary"></i>
                  <h5>Student management</h5>
                  <p className="text-muted">Track Performance, track student records in one place</p>
                </div>
              </div>
              {/* second split */}
              <div className="col-md-4 mb-4">
                <div className="card shadow p-4">
                  <i className="fas fa-chalkboard-teacher fa-3x mb-3 text-primary"></i>
                  <h5>Lecturers Tools</h5>
                  <p text-muted>Manage classes, assignments, student progress</p>
                </div>
              </div>
              <div className="col-md-4 mb-4">
                <div className="card shadow p-4">
                  <i className="fas fa-user-cog fa-3x mb-3 text-primary"></i>
                  <h5>Admin Rools</h5>
                  <p className="text-muted">Control access, create accounts, manage resources</p>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* Login section */}
        <section id="login" className="justify-content-center align-items-center d-flex flex-column">
          <div className="text-center p-5 shadow rounded bg-white">
            <h1>Student Management</h1>
            <p>Please Login with credentials provided by the administarator</p>
            <div className="">
              <Link to='/login' className=" login-btn btn w-100 m-3 text-white" >Login</Link>
            </div>
          </div>
        </section>
        {/* contact section */}
        {/* split into 3 col-md-4 */}
        <section id="contact" className="text-light mt-4 p-3" >
          <div className="container">
            <div className="row mx-auto">
              {/* first split */}
              <div className="col-md-4 text-center mb-4">
                <i className="fas fa-map-marker-alt"></i>
                <h6>Address</h6>
                <p>Nairobi, Kenya <br /> Westpoint, mpaka road</p>
                </div>
                {/* second split */}
                <div className="col-md-4 text-center mb-4">
                <i className="fas fa-phone"></i>
                <h6>Contact Us</h6>
                <p>0712345678 <br />0798765432 </p>
                </div>
                <div className="col-md-4 text-center mb-4">
                <i className="fas fa-envelope"></i>
                <h6>Email Address</h6>
                <p>edumanage@gmail.com <br /> support@edu.com </p>
                </div>
            </div>
          </div>
        </section>
        <footer className="text-center bg-dark text-light">
          <div className="container">
            {/* let copyright display the year using js year object */}
            <p className="mb-0">
              &copy; {new Date().getFullYear()} 
                Edumanage all rights reserved</p>
          </div>
        </footer>
    </div>
  );
};

export default LandingPage;
