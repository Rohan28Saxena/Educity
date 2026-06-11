import React from 'react'
import gallery1 from '../../assets/gallery1.jpg'
import gallery2 from '../../assets/gallery2.jpg'
import gallery3 from '../../assets/gallery4.jpg'
import gallery4 from '../../assets/gallery4.jpg'
import white_arrow from '../../assets/white_arrow.png'
import './Campus.css'
const Campus = () => {
  return (
    <div className='campus'>
      <div className="gallery">
        <img src={gallery1} alt="" />
         <img src={gallery2} alt="" />
          <img src={gallery3} alt="" />
           <img src={gallery4} alt="" />
      </div>
      <button className='btn dark-btn'>See More Here <img src={white_arrow} alt="" /></button>
    </div>
  )
}

export default Campus
