import { NavLink } from "react-router-dom";
import classNames from "classnames";

export default function Navbar() {
  const activeLink = ({ isActive }) =>
    classNames("px-4 py-2 rounded transition", {
      "bg-blue-600 text-white": isActive,
      "text-gray-700 hover:bg-gray-200": !isActive,
    });

  return (
    <nav className="flex gap-4 bg-gray-100 p-4 shadow">
      <NavLink to="/" className={activeLink}>
        Home
      </NavLink>

      <NavLink to="/about" className={activeLink}>
        About
      </NavLink>

      <NavLink to="/contact" className={activeLink}>
        Contact
      </NavLink>
    </nav>
  );
}
