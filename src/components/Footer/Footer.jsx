import "./Footer.css";

import {
  FaHome,
  FaUser,
  FaCode,
  FaBolt,
  FaInstagram,
  FaTelegram,
  FaGithub
} from "react-icons/fa";

function Footer() {

  const scrollTo = (id) => {

    document
      .getElementById(id)
      ?.scrollIntoView({
        behavior:"smooth"
      });
  };

  return (

    <footer className="footer">

      <div className="footer-line"></div>

      <div className="footer-content">

        {/* RIGHT */}

        <div className="footer-nav">

          <button onClick={() => scrollTo("home")}>
            <FaHome />
          </button>

          <button onClick={() => scrollTo("about")}>
            <FaUser />
          </button>

          <button onClick={() => scrollTo("projects")}>
            <FaCode />
          </button>

          <button onClick={() => scrollTo("skills")}>
            <FaBolt />
          </button>

        </div>

        {/* CENTER */}

        <div className="footer-social">

          <a href="#">
            <FaInstagram />
          </a>

          <a href="#">
            <FaTelegram />
          </a>

          <a href="#">
            <FaGithub />
          </a>

        </div>

        {/* LEFT */}

        <div className="footer-brand">

          <h3>SaLeH Hosseini</h3>

          <span>
            Front-End Developer
          </span>

        </div>

      </div>

    </footer>
  );
}

export default Footer;