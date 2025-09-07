import { NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="nav">
      <div className="brand">🏥 Hospital Management</div>
      <NavLink to="/" end className={({isActive}) => isActive ? "active" : ""}>Hospitals</NavLink>
      <NavLink to="/doctors" className={({isActive}) => isActive ? "active" : ""}>Doctors</NavLink>
      <NavLink to="/patients" className={({isActive}) => isActive ? "active" : ""}>Patients</NavLink>
    </nav>
  );
}
