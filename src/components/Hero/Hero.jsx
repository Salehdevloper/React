import "./Hero.css";

import profile from "../../assets/images/profile.jpg";

import {
  FaInstagram,
  FaTelegram,
  FaWhatsapp,
  FaGithub
} from "react-icons/fa";

import { TypeAnimation } from "react-type-animation";

import { motion } from "framer-motion";

function Hero() {
  return (
    <section id="home" className="hero">

      <motion.div
        className="hero-card"
        initial={{ opacity: 0, y: 80 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >

        <div className="profile-image">
          <img src={profile} alt="Mohammad Saleh" />
        </div>

        <div className="hero-info">

          <h1 className="hero-name">
            SaLeH Hosseini 
        </h1>

          <div className="hero-type">

            <TypeAnimation
              sequence={[
                "Front-End Developer",
                2000,
                "",
                500
              ]}
              speed={40}
              repeat={Infinity}
            />

          </div>

          <div className="socials">

            <a href="https://github.com/Salehdevloper" target="_blank">
              <FaGithub />
            </a>

            {/* <a href="https://wa.me/qr/GSJXSAKECBKMG1" target="_blank">
              <FaWhatsapp />
            </a> */}

            <a href="https://t.me/iMrSaLeH" target="_blank">
              <FaTelegram />
            </a>

            <a href="https://www.instagram.com/saleh.hosseini.87?igsh=MThtYTA5d2J3ODJ1Zg==" target="_blank">
              <FaInstagram />
            </a>

          </div>

        </div>

      </motion.div>

    </section>
  );
}

export default Hero;