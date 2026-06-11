import React from 'react'
import './Hero.css' 

import white_arrow from '../../assets/white_arrow.png'





const Hero = () => {
  return (
    <div className='hero'>
      <div className='hero-text'>
        <h1>We Ensure better Education for a better world</h1>
        <p>Provide all kind of courses. Our cutting edge education for a better world. With the knowledge ,skills and expeeriences needed to exxcel in the dynamic field of education</p>
        <button className='btn'>Explore more <img src={white_arrow} alt="" srcset="" /> </button>
        
        
      </div>
      
    </div>
  )
}

export default Hero
