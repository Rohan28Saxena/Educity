import React, { useRef } from 'react'
import './Testimonials.css'
import next from '../../assets/next.png'
import back from '../../assets/back.png'
import user1 from '../../assets/user1.jpg'
import user2 from '../../assets/user2.jpg'


const Tesimonials = () => {

    const slider=useRef();
    let tx=0;

    const slideForward=()=>{
        if(tx>-50){
            tx-=25
        }
        slider.current.style.transform=`translateX(${tx}%)`
    }
    const slideBackward=()=>{
        if(tx < 0){
            tx+=25
        }
        slider.current.style.transform=`translateX(${tx}%)`
        
    }





  return (
    
        <div className='testimonial'>
        
            <img src={back} alt="" className='back' onClick={slideBackward} />
            <img src={next} alt="" className='next' onClick={slideForward} />
            
            
            <div className="slider">
                <ul ref={slider}>
                    <li>
                        <div className="slide">
                            <div className="user-info">
                                <img src={user1} alt="" />
                                <div>
                                    <h3>William Jackson 1</h3>
                                    <span>Edusity,USA</span>
                                </div>
                            </div>
                            <p>Choosing to pursue my degree at Edusity was one of the best decisions I've ever made. The supportive community, state-of-the -art facilities, and commitment to acedmic excellence have truly exceeded my expectations.</p>
                        </div>

                    </li>
                    <li>
                        <div className="slide">
                            <div className="user-info">
                                <img src={user1} alt="" />
                                <div>
                                    <h3>William Jackson 2</h3>
                                    <span>Edusity,USA</span>
                                </div>
                            </div>
                            <p>Choosing to pursue my degree at Edusity was one of the best decisions I've ever made. The supportive community, state-of-the -art facilities, and commitment to acedmic excellence have truly exceeded my expectations.</p>
                        </div>

                    </li>
                     <li>
                        <div className="slide">
                            <div className="user-info">
                                <img src={user1} alt="" />
                                <div>
                                    <h3>William Jackson 3</h3>
                                    <span>Edusity,USA</span>
                                </div>
                            </div>
                            <p>Choosing to pursue my degree at Edusity was one of the best decisions I've ever made. The supportive community, state-of-the -art facilities, and commitment to acedmic excellence have truly exceeded my expectations.</p>
                        </div>

                    </li>
                    <li>
                        <div className="slide">
                            <div className="user-info">
                                <img src={user1} alt="" />
                                <div>
                                    <h3>William Jackson 4</h3>
                                    <span>Edusity,USA</span>
                                </div>
                            </div>
                            <p>Choosing to pursue my degree at Edusity was one of the best decisions I've ever made. The supportive community, state-of-the -art facilities, and commitment to acedmic excellence have truly exceeded my expectations.</p>
                        </div>

                    </li>
                    
                    
                </ul>
            </div>
            
        </div>
            
  )
}

export default Tesimonials
