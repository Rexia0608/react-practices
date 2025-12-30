import React from "react";
import { NavLink, Link } from "react-router-dom";
import { BiLogoReact } from "react-icons/bi";
import classNames from "classnames";

const Navbar = () => {
  const activeLink = ({ isActive }) =>
    classNames(
      "py-1 px-3 text-lg font-light rounded-2xl transition duration-300",
      {
        "bg-slate-700 text-sky-300": isActive,
        "text-white hover:text-sky-300 hover:bg-slate-700": !isActive,
      }
    );
  return (
    <nav className="bg-slate-800 shadow-lg flex items-center justify-around py-3 px-32 fixed top-0 left-0 w-full">
      <Link to="/">
        <span className="font-semibold text-lg flex items-center gap-3 text-blue-400">
          <BiLogoReact className="text-2xl" />
          <span>React Router</span>
        </span>
      </Link>

      <div className="flex items-center gap-5">
        <NavLink to="/" className={activeLink}>
          Home
        </NavLink>

        <NavLink to="/about" className={activeLink}>
          About
        </NavLink>

        <NavLink to="/contact" className={activeLink}>
          Contact
        </NavLink>

        <NavLink to="/products" className={activeLink}>
          Products
        </NavLink>
      </div>
    </nav>
  );
};

export default Navbar;
