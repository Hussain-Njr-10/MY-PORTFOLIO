import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Sidebar from './Sidebar';
import Home from './Home';
import About from './About';
import Profile from './Profile';
import Contact from './Contact';
import Links from './Links';
import Projects from './Projects';

import './Css.css';


function App() {
  return (
        <BrowserRouter>
      <div className="container">
        <Sidebar />
        <div className="content">
          {/* <Home/>
          <About />
          <Profile />
          <Contact />
          <Links /> */}
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/links" element={<Links />} />
            <Route path="/projects" element={<Projects />} />
          </Routes>
        </div>
      </div>
    // </BrowserRouter>
  );
}

export default App;
