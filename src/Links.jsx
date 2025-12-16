import React from 'react'

const Links = () => {
  return (
    <div id="contact-links">
  <h1>Contact & Hire Me</h1>
  <ul>
    <li>
      <a href="mailto:shaikhsabina667@gmail.com" target="_blank" rel="noopener noreferrer">
        <button className="btn">
          <i className="fa-solid fa-envelope" style={{marginRight: '8px'}} /> Email Me
        </button>
      </a>
    </li>
    <li>
      <a href="https://wa.me/8104749255" target="_blank" rel="noopener noreferrer">
        <button className="btn">
          <i className="fa-brands fa-whatsapp" style={{marginRight: '8px'}} /> WhatsApp
        </button>
      </a>
    </li>
    <li>
      <a href="https://www.linkedin.com/in/yourprofile/" target="_blank" rel="noopener noreferrer">
        <button className="btn">
          <i className="fa-brands fa-linkedin" style={{marginRight: '8px'}} /> LinkedIn
        </button>
      </a>
    </li>
    <li>
      <a href="/your-resume.pdf" download>
        <button className="btn">
          <i className="fa-solid fa-file-arrow-down" style={{marginRight: '8px'}} /> Download Resume
        </button>
      </a>
    </li>
  </ul>
</div>

  )
}

export default Links