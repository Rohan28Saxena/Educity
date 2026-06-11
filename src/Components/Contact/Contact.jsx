import React from 'react'
import './Contact.css'
import email from '../../assets/email.png'
import gmail from '../../assets/gmail.png'
import location from '../../assets/location.png'
import phone from '../../assets/phone-call.png'
import white from '../../assets/white_arrow.png'


const Contact = () => {
    const [result, setResult] = React.useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending....");
    const formData = new FormData(event.target);

    formData.append("access_key", "3e84018d-8e23-4e49-9d99-773962783d21");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });

    const data = await response.json();

    if (data.success) {
      setResult("Form Submitted Successfully");
      event.target.reset();
    } else {
      console.log("Error", data);
      setResult(data.message);
    }
  };
  return (
    <div className='contact'>
        <div className="contact-col">
            <h3>Send Us a message <img src={email} alt="" /></h3>
            <p>Feel free to reach out through contact form or find our contact information below. Your feedback, questions and suggestions are important to us as we strive to provide exceptional service to our university community</p>
            <ul>
                <li><img src={gmail} alt="" />contact@educity.co.in</li>
                <li><img src={phone} alt="" />9300-800-800</li>
                <li><img src={location} alt="" />Sector 51, Noida, Uttar Prades</li>
                
            </ul>
        </div>
        <div className="contact-col">
            <form onSubmit={onSubmit}>
                <label>Your Name</label>
                <input type="text" name='name' placeholder='Enter Your Name' required />
                <label >Phone Number</label>
                <input type="tel" name="phone" placeholder='Enter Your Mobile Number' />
                <label>Write Your Message here</label>
                <textarea name="message"  rows="6" placeholder='Enter Your Message' required></textarea>
                <button type='submit' className='btn dark-btn'>Submit Now <img src={white} alt="" /></button>
            </form>
            <span>{result}</span>

        </div>
      
    </div>
  )
}

export default Contact
