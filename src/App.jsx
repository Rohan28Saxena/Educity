import React, { useState } from 'react'
import Navbar from './Components/Navbar/Navbar.jsx'
import Hero from './Components/Hero/Hero.jsx'
import Programs from './Components/Programs/Programs.jsx'
import Title from './Components/Title/Title.jsx'
import About from './Components/About/About.jsx'
import Campus from './Components/campus/Campus.jsx'
import Tesimonials from './Components/Testimonials/Tesimonials.jsx'
import Contact from './Components/Contact/Contact.jsx'
import Footer from './Components/Footer/Footer.jsx'
import VideoPlayer from './Components/Video Player/VideoPlayer.jsx'

const App = () => {
  const [playState,setPlayState]=useState(false)
  return (
    <div>
      <Navbar/>
      <Hero/>
      <div className="container"> 
        <Title subtitle='Our Programm' title='What we offer'/>
        <Programs/>
        <About setPlayState={setPlayState}/>
        <Title subtitle='Galary' title='Campus Photos'/>
        <Campus/>
        <Title subtitle='Testimonials' title='What student says'/>
        <Tesimonials/>
        <Title subtitle='Contact Us' title='Get in Touch'/>
        <Contact/>
        <Footer/>
      </div>
     <VideoPlayer playState={playState} setPlayState={setPlayState}/>
       
    </div>
  )
}

export default App
