import React from 'react';
import ReactDOM from 'react-dom/client';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';



function Onlinesupermarket() {
  return (
    <>
     <style>
        {`
          .navbar {
            background-color: pink;
            transition: background-color 0.3s;
          }
          
           body {
            background-image: url('/imageofcat.png'); /* put the file in /public */
            background-size: cover;
            background-position: center;
            background-repeat: no-repeat;
            margin-bottom:700px
          }

          .navbar:hover {
            background-color: hotpink;
          }

          .nav-link:hover {
            color: white !important;
            background-color: #FFB6C1
          }
        `}
      </style>
      
        <nav className="navbar navbar-expand-sm " style={{backgroundColor:'pink',color:"white"}}>
          <div className="container-fluid">
            <a className="navbar-brand" href="#">Jiayi's Portfolio</a>
            <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#collapsibleNavbar">
              <span className="navbar-toggler-icon"></span>
            </button>
            <div className="collapse navbar-collapse" id="collapsibleNavbar">
              <ul className="navbar-nav" >
                <li className="nav-item" >
                  <a className="nav-link" href="#" style={{color:'grey'}}>About Me</a>
                </li>
                <li className="nav-item">
                  <a className="nav-link" href="#" style={{color:'grey'}}>Certificate</a>
                </li>
                <li className="nav-item">
                  <a className="nav-link" href="#" style={{color:'grey'}}>Achievement</a>
                </li>
                <li className="nav-item">
                  <a className="nav-link" href="#" style={{color:'grey'}}>Contact me</a>
                </li>
              </ul>
            </div>
          </div>
        </nav>

      
      

    </>

  )
}
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<Onlinesupermarket />
  
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals

