import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
// const axios = require('axios')

function Feedback() {

  // const [name, setname] = useState('');
  // const [email, setemail] = useState('');
  // const [feedback, setfeedback] = useState('');
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  const se = async (event) => {
    event.preventDefault();
    try {
      let name = document.querySelector('#name');
      let email = document.querySelector('#email');
      let feedback = document.querySelector('#feed');
      console.log(name.value, email.value, feedback.value);
      // await axios.post('http://localhost:800/feedback/', { name: name.value, email: email.value, feedback: feedback.value })
      await axios.post('https://portfolio-backend-three-xi.vercel.app/feedback/', { name: name.value, email: email.value, feedback: feedback.value })
      alert("Your Feedback Has Been Recorded");
      navigate('/');
    }
    catch (err) {
      alert("Internal Error Ocuured")
    }
  }

  const [stud, setstud] = useState([]);


  useEffect(() => {
    // axios.get('http://localhost:800/getfeedback/').then((res) => {
    axios.get('https://portfolio-backend-three-xi.vercel.app/getfeedback/').then((res) => {
      // console.log(res.data) ;
      setstud(res.data);
      setLoading(false);
    })
      .catch(err => console.log(err));
  }, [])

  return (
    <>

      <div className='data-box' > 
        {loading ? (
          <div className="feedback-loading">
            <div className="feedback-spinner"></div>
            <span>Loading feedback...</span>
          </div>
        ) : (
        <table>
          <thead>
            <tr>
              <th>NAME</th>
              <th>EMAIL ID</th>
              <th>FEEDBACK</th>
            </tr>
          </thead>
          <tbody>
            {
              stud.map((data, key) => (

                <tr>
                  <td>{data.name}</td>
                  <td>{data.email}</td>
                  <td>{data.feedback}</td>
                </tr>

              ))
            }

          </tbody>

        </table>
        )}
      </div>
      <div className="feedback-page">
        <div className="feedback-intro">
          <h1>Feedback</h1>
          <p>Share your experience or suggest improvements for the portfolio.</p>
        </div>
        <form onSubmit={se} id='feed-box'>
          <h3>Give your feedback</h3>
          <div className="form-field">
            <label htmlFor="name">Name</label>
            <input name='name' placeholder="Your name" id='name' required />
          </div>
          <div className="form-field">
            <label htmlFor="email">Email ID</label>
            <input type="email" name='email' placeholder="you@example.com" id='email' required />
          </div>
          <div className="form-field">
            <label htmlFor="feed">Feedback</label>
            <textarea name='feedback' placeholder="Your feedback" id='feed' rows="5" required></textarea>
          </div>
          <button className='hover_button' type="submit">Submit</button>
        </form>
      </div>
    </>

  )
}

export default Feedback



