import React from 'react'
import './App.css'
const App = () => {
  return (
    <>
    <div className='dashbord'>
      <aside className='sidebar'>
        <h2>STUDENT</h2>
        <a href="#dashbord">Dashboard</a>
        <a href="#courses">My Courses</a>
        <a href="#results">Results</a>
        <a href="#settings">Settings</a>
      </aside>
      <main className='main'>
        <header>
          <h2>Student Dashboard</h2>
          <p>Welcome back, John!</p>
        </header>

        <section className='stats'>
          <div className='stat-card'>
            <h3>05</h3>
            <p>My Courses</p>
          </div>
          <div className='stat-card'>
            <h3>12</h3>
            <p>Assignments</p>
          </div>
          <div className='stat-card'>
            <h3>85%</h3>
            <p>Average Score</p>
          </div>
        </section>
        <section className='courses' id='courses'>
          <h2>My Learning Courses</h2>

          <div className='course-card'>
            <h3>HTML$ CSS</h3>
            <p>Course Progress: 80%</p>
            <div className='progrss'>
              <div className='progrss-fill html'></div>
            </div>
          </div>
          <div className='course-card'>
            <h3>React Development</h3>
            <p>Course progress: 50%</p>
            <div className='progress'>
              <div className='progrss-fill react'></div>
            </div>
          </div>

          <div className='course-card'>
            <h3>Database Managment</h3>
            <p>Course progress: 30%</p>
            <div className='progress'>
              <div className='progress-fill database'></div>
            </div>
          </div>
        </section>
        <footer id='settings'>
          © 2026 Student Learning Platform
        </footer>
      </main>
    </div>
    </>
  )
}

export default App
