import React from "react";
import "../styles/Footer.css";
import { FaGithub, FaLinkedin, FaTwitter, FaInstagram } from "react-icons/fa";


const Footer = () => {
  return (
    <footer className="footer-container">
      <div className="footer-icons">
        <a href="#" target="_blank">
          <FaGithub />
        </a>
        <a href="#" target="_blank">
          <FaLinkedin />
        </a>
        <a href="#" target="_blank" >
          <FaTwitter />
        </a>
        <a href="#" target="_blank">
          <FaInstagram />
        </a>
      </div>


      <p className="footer-text">
        © 2025 All Rights Reserved | Made with ❤️ by <strong>WeMade</strong>
      </p>
    </footer>
  );
};


export default Footer;


