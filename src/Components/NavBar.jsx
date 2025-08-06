import React from "react";
import {Link} from "react-router-dom";
import img from "../assets/v.png"
import "../Styles/NavBar.css"





export default function NavBar(){
    return(
        <nav className="navbar">
        <div className="navbar-logo">
            <img src={img} atl="portfolio logo"/>
            <span className="brand-text">Jeva</span>
        </div>
    
        <ul className="navbar-links">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/skills">Skills</Link></li>
            <li><Link to="/resume">Resume</Link></li>
            <li><Link to="/portfolio">Portfolio</Link></li>
            <li><Link to="/certificates">Certificates</Link></li>
            <li><Link to="/contact">Contact</Link></li>
        </ul>
        </nav>
    )
}