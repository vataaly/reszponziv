import { NavLink } from "react-router-dom"

const Navbar = () => {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container">

        {/* LOGO */}
        <NavLink className="navbar-brand" to="/">
          Diáknyilvántartó
        </NavLink>

        {/* HAMBURGER */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#foMenu"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* MENÜ */}
        <div className="collapse navbar-collapse" id="foMenu">
          <ul className="navbar-nav ms-auto">

            <li className="nav-item">
              <NavLink
                to="/"
                className={({ isActive }) =>
                  "nav-link" + (isActive ? " active" : "")
                }
              >
                Kezdőlap
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink
                to="/lista"
                className={({ isActive }) =>
                  "nav-link" + (isActive ? " active" : "")
                }
              >
                Diákok listája
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink
                to="/uj"
                className={({ isActive }) =>
                  "nav-link" + (isActive ? " active" : "")
                }
              >
                Új diák
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink
                to="/modosit"
                className={({ isActive }) =>
                  "nav-link" + (isActive ? " active" : "")
                }
              >
                Módosítás
              </NavLink>
            </li>

          </ul>
        </div>
      </div>
    </nav>
  )
}

export default Navbar