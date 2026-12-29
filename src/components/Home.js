import React from 'react'
import IMG1 from './images/IMG1.png'
import Typed from 'typed.js';
import { useNavigate } from 'react-router-dom';


const socialLinks = [
  {
    href: 'https://www.linkedin.com/in/ravi-prasad-gupta/',
    favicon: 'https://www.google.com/s2/favicons?domain=linkedin.com&sz=64',
    label: 'LinkedIn',
  },
  {
    href: 'https://www.instagram.com/ravigupta7727/?hl=en',
    favicon: 'https://www.google.com/s2/favicons?domain=instagram.com&sz=64',
    label: 'Instagram',
  },
  {
    href: 'https://www.facebook.com/profile.php?id=100014389154807',
    favicon: 'https://www.google.com/s2/favicons?domain=facebook.com&sz=64',
    label: 'Facebook',
  },
  {
    href: 'https://github.com/ravi9879',
    favicon: 'https://www.google.com/s2/favicons?domain=github.com&sz=64',
    label: 'GitHub',
  },
];

function Portfolio() {

  // let p1 = document.getElementById('resume');
  // p1.addEventListener('onclick', function r() {
  //   let p2 = document.getElementById('resume');
  //   p2.style.background = 'red';
  // });

  const navigate = useNavigate();  

  const connect = () => {
    navigate('/connect')
  }


  // const instag =()=>{  
  //   <a href='https://github.com/ravi9879'></a>
  //   av('https://github.com/ravi9879')
  // }

  const el = React.useRef(null);

  React.useEffect(() => {
    const typed = new Typed(el.current, {
      strings: ['Coder.', 'Frontend Developer.', 'Backend Developer.'],
      typeSpeed: 50,
      startDelay: 1000,
      backSpeed: 80,
    });

    return () => {
      typed.destroy();
    };
  }, []);


  return (
    <>
      <div className='flex-1'>
        <img src={IMG1} alt="Ravi Prasad Gupta" className='personal' />
        <div className='flex-2'>
          <h2>Hi , I am <span>Ravi Prasad Gupta. </span></h2>
          <h2>I am a Passionate <span ref={el} /> </h2>
          <button className='hover_button'>
            {/* <a href='https://drive.google.com/file/d/1cIZuBQ7z8KKMouWDVmh5AkdabtDro1Mc/view?usp=sharing'>Download Resume</a> */}
            <a target='_blank' rel='noreferrer' href='https://drive.google.com/file/d/13Y1hpyE4LhanOGnQ69IWhs4CyvdI3X66/view?usp=sharing'>Download Resume</a>
          </button>
          <button className='hover_button' onClick={connect} >Connect To Me</button>
          <footer>
            {socialLinks.map(({ href, favicon, label }) => (
              <a key={label} href={href} target='_blank' rel='noreferrer'>
                <img src={favicon} alt={`${label} favicon`} className='all' />
              </a>
            ))}
          </footer>  
        </div>


      </div>
    </>
  )
}

export default Portfolio  
 
