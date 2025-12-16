import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Links from './Links';

function Home() {
  console.log("this is homepage");
  
  return (
    <div id="home">
      <div className="bounce">
        <h1 style={{ textDecoration: "2px underline" }}>WELCOME!</h1>
      </div>
      <div className="intro" style={{ width: "60%" }}>
        <h1>Hi, I'm <span>Hussain Ahmad</span></h1>
        <h3>Web Developer</h3>
        <p style={{ marginTop: "10px" }}>This Is My Portfolio Page...</p>
        <div className="button" style={{ paddingLeft: "10px", marginTop: "20px" }}>

          <Link to="/links">
          <button className="btn">
            <i className="fa-solid fa-paper-plane"></i>Hire Me
            </button>
          </Link>

          <Link to="/projects">
          <button className="btn">My Projects</button>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Home;
