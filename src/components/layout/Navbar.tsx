import { useAuth } from '@hooks/useAuth'
import './Navbar.css'

const Navbar = () => {
  const { user, logout } = useAuth()

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-brand">
          <h1>Bug Tracker</h1>
        </div>
        
        <div className="navbar-actions">
          {user && (
            <>
              <span className="user-info">{user.name}</span>
              <button onClick={() => logout()} className="btn btn-logout">
                Logout
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
  )
}

export default Navbar
