import React from "react";
import { IoCartOutline } from "react-icons/io5";

const Navbar = () => {
  const navLinks = ["Products", "Features", "Pricing", "Testimonials", "FAQ"];

  return (
    <div className="bg-base-100 shadow-sm">
      <div className="max-w-300 mx-auto navbar px-4">
        <div className="navbar-start">
          <div className="dropdown lg:hidden">
            <label tabIndex={0} className="btn btn-ghost">
              ☰
            </label>
            <ul className="menu menu-sm dropdown-content mt-3 z-1 w-52 rounded-box bg-base-100 p-2 shadow">
              {navLinks.map((link) => (
                <li key={link}>
                  <a href="#">{link}</a>
                </li>
              ))}
            </ul>
          </div>
          <a
            className="text-3xl font-bold bg-linear-to-b from-[#4f39f6] to-[#9514fa] bg-clip-text text-transparent"
          >
            DigiTools
          </a>
        </div>

        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal gap-4">
            {navLinks.map((link) => (
              <li key={link}>
                <a href="#" className="font-medium hover:text-primary">
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="navbar-end gap-2">
          <button className="btn btn-ghost btn-circle">
            <IoCartOutline className="text-xl" />
          </button>
          <button className="btn btn-ghost hidden sm:inline-flex">Login</button>

          <button className="btn rounded-full px-5 bg-linear-to-b from-[#4f39f6] to-[#9514fa] text-white hover:from-[#4f39f6] hover:to-[#9514fa]/90">
            Get Started
          </button>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
