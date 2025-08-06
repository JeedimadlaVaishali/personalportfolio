import React from 'react'
import {Routes,Route} from "react-router-dom"
import Home from "./Pages/Home"
import About from "./Pages/About"
import Certificates from "./Pages/Certificates"
import Portfolio from "./Pages/Portfolio"
import Resume from "./Pages/Resume"
import Skills from "./Pages/Skills"
import Contact from "./Pages/Contact"
import NavBar from "./Components/NavBar"

function App() {
  return (
    <div>
      <NavBar/>
      <Routes>
        <Route path='/' element={<Home/>}></Route>
        <Route path='/about' element={<About/>}></Route>
        <Route path='/skills' element={<Skills/>}></Route>
        <Route path='/resume' element={<Resume/>}></Route>
        <Route path='/portfolio' element={<Portfolio/>}></Route>
        <Route path='/certificates' element={<Certificates/>}></Route>
        <Route path='/contact' element={<Contact/>}></Route>
        </Routes>
        
    </div>
  )
}

export default App