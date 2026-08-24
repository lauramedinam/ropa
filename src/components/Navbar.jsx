import { NavLink } from 'react-router-dom';

function Navbar() {
  return (
    <nav>
      <NavLink to="/">Ropa</NavLink>
      <NavLink to="/vestido">Vestido</NavLink>
      <NavLink to="/conjunto">Conjunto</NavLink>
    </nav>
  )
}
export default Navbar;
