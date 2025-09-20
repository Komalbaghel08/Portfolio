import React, { useState } from "react";
import pic from "../../public/photo.avif";
import { AiOutlineMenu } from "react-icons/ai";
import { IoCloseSharp } from "react-icons/io5";
import { Link } from "react-scroll";
import { FaDownload } from "react-icons/fa"; // 👈 resume icon

function Navbar() {
  const [menu, setMenu] = useState(false);

  const navItems = [
    { id: 1, text: "Home" },
    { id: 2, text: "About" },
    { id: 3, text: "Project" },
    { id: 4, text: "Skills" },
    { id: 5, text: "Contact" },
  ];

  return (
    <>
      <div className="max-w-screen-2xl container mx-auto px-4 md:px-20 h-16 shadow-md fixed top-0 left-0 right-0 z-50 bg-white">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex space-x-2">
            <img src={pic} className="h-12 w-12 rounded-full" alt="logo" />
            <h1 className="font-semibold text-xl cursor-pointer">
              Koma<span className="text-green-500 text-2xl">l</span>
              <p className="text-sm">Web Developer</p>
            </h1>
          </div>

          {/* Desktop Navbar */}
          <div className="flex items-center space-x-6">
            <ul className="hidden md:flex space-x-8">
              {navItems.map(({ id, text }) => (
                <li
                  className="hover:scale-105 duration-200 cursor-pointer"
                  key={id}
                >
                  <Link
                    to={text}
                    smooth={true}
                    duration={500}
                    offset={-70}
                    activeClass="active"
                  >
                    {text}
                  </Link>
                </li>
              ))}
            </ul>

            {/* Resume Button (desktop only) */}
            <a
              href="../../public/Resume.pdf" 
              download
              className="hidden md:inline-flex items-center gap-2 text-black hover:bg-green-400 font-bold px-4 py-2 rounded-lg shadow-md transition-all duration-300"
            >
              <FaDownload size={18} />
              Resume
            </a>

            {/* Mobile Menu Button */}
            <div onClick={() => setMenu(!menu)} className="md:hidden cursor-pointer">
              {menu ? <IoCloseSharp size={24} /> : <AiOutlineMenu size={24} />}
            </div>
          </div>
        </div>

        {/* Mobile Navbar */}
        {menu && (
          <div className="bg-white">
            <ul className="md:hidden flex flex-col h-screen items-center justify-center space-y-6 text-xl font-semibold">
              {navItems.map(({ id, text }) => (
                <li
                  className="hover:scale-105 duration-200 cursor-pointer"
                  key={id}
                >
                  <Link
                    onClick={() => setMenu(!menu)}
                    to={text}
                    smooth={true}
                    duration={500}
                    offset={-70}
                    activeClass="active"
                  >
                    {text}
                  </Link>
                </li>
              ))}

              {/* Resume Button (mobile) */}
              <a
                href="./public/Resume.pdf"
                download
                onClick={() => setMenu(false)}
                className="inline-flex items-center gap-2  hover:bg-green-700 text-black font-bold px-5 py-3 rounded-lg shadow-md transition-all duration-300"
              >
                <FaDownload size={20} />
                Resume
              </a>
            </ul>
          </div>
        )}
      </div>
    </>
  );
}

export default Navbar;
