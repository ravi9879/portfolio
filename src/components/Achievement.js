import React from 'react'

function Work() {
  const skills = [
    { name: 'Python Programmer', rating: 5 },
    { name: 'C++ Programmer', rating: 5 },
    { name: 'DSA', rating: 4 },
    { name: 'HTML, CSS, JavaScript', rating: 4 },
    { name: 'Express', rating: 3 },
    { name: 'MongoDB', rating: 3 },
    { name: 'ReactJS', rating: 3 },
    { name: 'NodeJS', rating: 3 },
  ];

  return (
    <div className='box'>
      <h1 className="page-title">Skills</h1>
      <ol className="skills-list">
        {skills.map((skill, skillIndex) => (
          <li key={skill.name}>
            <b>{skill.name}</b>
            <span className="stars" aria-label={`${skill.rating} out of 5 stars`}>
              {[1, 2, 3, 4, 5].map(star => (
                <span
                  key={star}
                  aria-hidden="true"
                  className={`star ${star <= skill.rating ? 'filled' : 'empty'}`}
                  style={{ animationDelay: `${skillIndex * 120 + star * 70}ms` }}
                >
                  {star <= skill.rating ? '★' : '☆'}
                </span>
              ))}
            </span>
          </li>
        ))}
      </ol>
    </div>
  )
}

export default Work