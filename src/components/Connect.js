import React from 'react'
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

function Connect() {

  // const [name, setname] = useState('');
  // const [email, setemail] = useState('');
  // const [no, setno] = useState('');

  const av = useNavigate();

  const se = async (event) => {
    event.preventDefault();
    try { 
      // console.log(event.target)
      let name = document.querySelector('#name');
      let email = document.querySelector('#email');
      let num = document.querySelector('#num');
      await axios.post('https://portfolio-backend-three-xi.vercel.app/send/', { name: name.value, email: email.value, no: num.value })
      alert("You Will Be Contacted Shortly") ;
      av('/');
    }
    catch (err) { 
      alert("Internal Error") ;
      av('/');
    }
  }

  return (
    <>
      <div className="connect-page">
        <div className="connect-intro">
          <h1>Let’s connect</h1>
          <p>Share your details and I’ll get back to you shortly.</p>
        </div>
        <form onSubmit={se} className='form-card'>
          <h1>Enter your details</h1>
          <div className="form-field">
            <label htmlFor="name">Name</label>
            <input type="text" name='name' placeholder="Your name" id='name' required />
          </div>
          <div className="form-field">
            <label htmlFor="email">Email ID</label>
            <input type="email" name='email' placeholder="you@example.com" id='email' required />
          </div>
          <div className="form-field">
            <label htmlFor="num">Mobile number</label>
            <input type="tel" name='no' placeholder="Your mobile number" id='num' required />
          </div>
          <button className='hover_button' type="submit">Submit</button>
        </form>
      </div>
    </>
  )
}

export default Connect