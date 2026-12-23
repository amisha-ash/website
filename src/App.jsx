import React from "react";
import "./App.css";

function App() {
  return (
    <div className="container">

      {/* Navbar */}
      <nav className="navbar">
        <h2> GENLAB</h2>
<ul>
          <li>Home</li>
          <li>About</li>
          <li>Services</li>
          <li>Contact</li>
        </ul>
      </nav>
        

      {/* Welcome Section */}
      <section className="hero">
        <h1>Welcome to Genlab!</h1>

        <p>
         Genlab is a platform enviroment use to learn,experiment, and develop skills in emerging technologies.
        </p>

        <button>Get Started</button>
      </section>

      {/* Cards Section */}
      <section className="cards">

        <div className="card">
          <h3>Software development</h3>
          <p>
             Software and application.</p>
        </div>

        <div className="card">
          <h3>Web development </h3>
          <p> Maintaining websites.</p>
        </div>

        <div className="card">
          <h3>Mobile app development</h3>
          <p>Application for smartphone.</p>
        </div>
        <div className="card">
          <h3> cyber security</h3> 
          <p> protection of computer and data from cyber threats.</p>
          </div>
          
      </section>
     

    </div>
  );
}

export default App;