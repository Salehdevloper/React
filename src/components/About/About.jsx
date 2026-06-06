import "./About.css";

import profile from "../../assets/images/profile1.jpg";

import {
  FaUser,
  FaMapMarkerAlt,
  FaBirthdayCake,
  FaEnvelope,
  FaPaperPlane
} from "react-icons/fa";

function About() {
  return (
    <>
     
    <section id="about" className="about">
  <div className="section-title">

  <h1 className="bg-title">ABOUT ME</h1>

</div>
      <div className="about-card">
        <div className="about-image">

          <img
            src={profile}
            alt=""
          />

        </div>

        <div className="about-content">

          <div className="about-info">

            <div className="info-item">
              <FaUser />
              <span>محمد صالح حسینی</span>
            </div>

            <div className="info-item">
              <FaMapMarkerAlt />
              <span>البرز - کرج</span>
            </div>

            <div className="info-item">
              <FaBirthdayCake />
              <span>1387/05/19</span>
            </div>

            <div className="info-item">
              <FaEnvelope />
              <span>
                Mohammadsaleh.h2022@gmail.com
              </span>
            </div>

          </div>

          <button className="contact-btn">

            <FaPaperPlane />

           <a href="#contact"> تماس با من</a>

          </button>

        </div>
    
      </div>

    </section>
    </>

  );
}

export default About;