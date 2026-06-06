import "./Header.css";

import { useState } from "react";

import { Link } from "react-scroll";

import {
  FaHome,
  FaUser,
  FaCode,
  FaLaptopCode,
  FaMusic,
  FaHeart,
  FaEnvelope,
  FaBars,
  FaTimes
} from "react-icons/fa";

import logo from "../../assets/images/logo.png";

function Header() {

  const [menu,setMenu] = useState(false);

  return (
    <header className="header">

      <div className="logo">

        <img src={logo} alt="" />

      </div>

      <ul className={menu ? "nav active" : "nav"}>

        <li>
          <Link to="home" smooth duration={500}>
            <FaHome />
            خانه
          </Link>
        </li>

        <li>
          <Link to="about" smooth duration={500}>
            <FaUser />
            درباره من
          </Link>
        </li>

        <li>
          <Link to="projects" smooth duration={500}>
            <FaCode />
            نمونه کارها
          </Link>
        </li>

        <li>
          <Link to="skills" smooth duration={500}>
            <FaLaptopCode />
            مهارت ها
          </Link>
        </li>

        <li>
          <Link to="playlist" smooth duration={500}>
            <FaMusic />
            پلی لیست
          </Link>
        </li>

        <li>
          <Link to="favorites" smooth duration={500}>
            <FaHeart />
            مورد علاقه ها
          </Link>
        </li>

        <li>
          <Link to="contact" smooth duration={500}>
            <FaEnvelope />
            تماس با من
          </Link>
        </li>

      </ul>

      <button
        className="menu-btn"
        onClick={() => setMenu(!menu)}
      >
        {
          menu
            ? <FaTimes />
            : <FaBars />
        }
      </button>

    </header>
  );
}

export default Header;