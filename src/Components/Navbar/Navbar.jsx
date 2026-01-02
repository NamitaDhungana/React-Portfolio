import React, { useState } from "react";
import  "./Navbar.css";
import logo from "../../assets/Logo.svg";

export const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className='navbar'>
      <img src={logo} alt="" />
      <ul className='nav-menu'>  
          <li><a href="/home">Home</a></li>
          <li><a href="/about">About</a></li>
          <li><a href="/experience">Experience</a></li>
          <li><a href="/project">Project</a></li>
          <li><a href="/contact">Contact</a></li>
        </ul>
        <div className="nav-connect">Connect With Me</div>
      </div>
  );
}

 