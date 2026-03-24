import React from 'react'
import { useNavigate } from 'react-router-dom'

const Nav = () => {
  const navigate = useNavigate();


  return (
    <nav className="navbar">
        <h1 className="app-title">Artist Opportunities</h1>
        <div className="nav-buttons">
          <button 
            className={`nav-btn `}
            onClick={() => navigate('/artist')}
          >
            Artist View
          </button>
          <button 
            className={`nav-btn`}
            onClick={() => navigate('/admin')}
          >
            Admin View
          </button>
        </div>
      </nav>
  )
}

export default Nav