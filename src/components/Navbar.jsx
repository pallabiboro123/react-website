import { Link } from "react-router-dom";

function Navbar() {
  return (
    <div className="navbar">
      <h3>Pallabi Boro</h3>

      <div>
        <Link to="/">Home</Link>
        <Link to="/contact">Contact</Link>
        <Link to="/education">Education</Link>
        <Link to="/skills">Skills</Link>
        <Link to="/weather">Weather</Link>
      </div>
    </div>
  );
}

export default Navbar;