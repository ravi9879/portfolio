import React from 'react'
import Crud from './images/Crud.jpg'
import suduko from './images/suduko.png'
import chatApp from './images/chatApp.png'
import codeEditor from './images/codeEditor.svg'

function Project() {
  const projects = [
    {
      title: 'Delhi-Cart',
      description: 'A full-stack e-commerce experience with product browsing and cart flows.',
      image: 'https://149449856.v2.pressablecdn.com/wp-content/uploads/2017/11/Ecommerce-BTL.jpg',
      href: 'https://ecommerce-cyan-nine.vercel.app/',
    },
    {
      title: "Ravi's Code Editor",
      description: 'A full-stack code workspace with Monaco editing, multi-language execution, static analysis, complexity insights, and AI-style suggestions.',
      image: codeEditor,
      href: "https://code-editor-frontend-sandy.vercel.app/",
    },
    {
      title: 'Smart Chat App',
      description: 'A real-time chat application for quick and simple conversations.',
      image: chatApp,
      href: 'https://dtu-chat.vercel.app/',
    },
    {
      title: 'School App',
      description: 'A CRUD application for managing school-related records.',
      image: Crud,
      href: 'https://crud-one-hazel.vercel.app/',
    },
    {
      title: 'Sudoku Solver',
      description: 'A Sudoku solving application built around backtracking logic.',
      image: suduko,
      href: 'https://suduko-three.vercel.app/',
    },
  ];

  return (
    <> 
      <div className='project'>
        <h1 className="page-title">Projects</h1>
        <div className="project-grid">
          {projects.map(project => (
            <article className="project-card" key={project.title}>
              <img src={project.image} alt={`${project.title} preview`} />
              <div className="project-card-content">
                <h2>{project.title}</h2>
                <p>{project.description}</p>
                <button className='hover_button'>
                  <a href={project.href} target="_blank" rel="noreferrer">Visit the page</a>
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </>
  )
}

export default Project