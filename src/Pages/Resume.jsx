import React from 'react'
import "../styles/Resume.css"

function Resume() {
  return (
    <div>
      <div className = "resume-page">
        <h1 className = "name"> Jeedimadla Vaishali </h1>
        <p className = "location"> Hyderabad, Telangana </p>
        <p className = "contact">
          📞 +91 890765378 | 📧 Vaishali@gmail.com | <a href = "portfolio url" target = "_blank"> Porttfolio </a> | < a href = "LinkedIn Url" target = "_blank"> LinkedIn </a>
        </p>

        <section> 
          <h2> Objective </h2>
          <p>
           A dedicated AI/ML engineering graduate with a strong academic record and experience in cross-team collaboration.
 Passionate about designing, implementing, and securing software, with a commitment to delivering high-quality results
 and service.
          </p>
        </section>

        <section>
          <h2> Education </h2>
          <ul>
            <li><strong> B.Tech - AI/ML</strong> | MRUH | 2024 - 2028 | CGPA : 8.14</li>
            <li><strong> Intermediate </strong> | Narayana | 2022 - 2024 | CGPA : 8.8</li>
            <li><strong> SSC </strong> | St. Alphonsa's | 2021 - 2022 | CGPA : 8.8</li>
          </ul>
        </section>

        <section>
          <h2> Technical Skills </h2>
          <ul>
            <li><strtong> Languages : </strtong> C, MySQL, JavaScript </li>
            <li><strtong> Frameworks & Tech : </strtong> HTML, CSS, Bootstrap, ReactJS </li>
            <li><strtong> Tools : </strtong> HTML, CSS, Bootstrap, ReactJS </li>

          </ul>
        </section>
        <section>
          <h2>Projects</h2>
          <div className="project">
            <h3>🦷 Real-Time Dental Labs Automation Software</h3>
            <p>Role: Fronend Developer | Mar 2022 - July 2022</p>
            <ul>
              <li>Developed a Web app to manage dental business operations,doctor orders,and reports.</li>
              <li><strong>Tech stack:</strong>HTML,CSS,JS,jQuery,Bootstrap,Node.js,Express,Sequelize,MySql</li>
            </ul>
          </div>
        </section>
        
        <section>
          <h2> Research Projects </h2>
          <ul>
            <li><strong> 💸 Expense Tracker App : </strong> Gmail integration, regex processing, Node.js backend, React frontend. </li>
            <li><strong> 🤖 AgriCOnnect : </strong> AI voice input, ML Price Prediction, Multilingual Farmer Interface. </li>
            <li><strong> 🚌 Smart Ticket Route Finder :</strong> Suggests alternate bus routes for unavailable seats based on location data. </li>
          </ul>
        </section>

        <section>
          <h2>Certifications & Workshops</h2>
          <ul>
            <li>🎓Generative AI fro programming - MRUH Workshop</li>
            <li>📜ReactJS Complete Course - Infosys</li>
            <li>🔨Real-Time Project Certification - BDLABS</li>
            <li>📔IR4.0 Foundation - TechSaksham</li>

            
          </ul>
        </section>
        <section>
          <h2>Extra Cirricular Activities</h2>
          <ul>
            <li><strong>🔊Placement Cell Student Coordinator:</strong>Managed placement drives, handle communication. </li>
            <li><strong>👧Class Representative:</strong>Bridger communication between students and faculty,organized academic discussion.</li>
          </ul>
        </section>

        
        


      </div>
    </div>
  )
}

export default Resume