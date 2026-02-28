import { NavLink } from 'react-router-dom'
import './Sidebar.css'

const Sidebar = () => {
  return (
    <aside className="sidebar">
      <nav className="sidebar-nav">
        <NavLink to="/" end className="sidebar-link">
          Dashboard
        </NavLink>
        <NavLink to="/bugs" className="sidebar-link">
          All Bugs
        </NavLink>
        <NavLink to="/bugs/new" className="sidebar-link">
          Create Bug
        </NavLink>
      </nav>
    </aside>
  )
}

export default Sidebar
