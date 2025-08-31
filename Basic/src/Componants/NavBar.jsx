import React, { useState } from "react";

const NavBar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);
  return (
    <>
      <div className="">
        <nav className="navBar">
          <div className="Logo   text-2xl font-bold"> Logo Mangeh </div>
          {/* Hamburger Button */}
          <button className="menu-btn" onClick={toggleMenu}>
            ☰
          </button>

          <ul className={isOpen ? "nav-links active:" : "nav-links"}>
            <li>
              <a
                href="#"
                //   className="px-3 py-1 hover:[background-color:aquamarine] transition duration-300"
              >
                Profile
              </a>
            </li>
            <li>
              <a href="#">About</a>
            </li>
            <li>
              <a href="#">Contact</a>
            </li>
            <li>
              <a href="#">Skills</a>
            </li>
            <li>
              <a href="#">GitHub</a>
            </li>
          </ul>
        </nav>
      </div>
    </>
  );
};

export default NavBar;
