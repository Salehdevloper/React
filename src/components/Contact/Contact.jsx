import "./Contact.css";

import {
  FaUser,
  FaEnvelope,
  FaPen,
  FaPaperPlane,
  FaTelegram,
  FaInstagram,
  FaWhatsapp,
  FaGithub
} from "react-icons/fa";

function Contact() {

  const handleSubmit = (e) => {
    e.preventDefault();

    alert("پیام ارسال شد)");
  };

  return (
    <section id="contact" className="contact">
        <div className="section-title">

  <h1 className="bg-title">CONTACT</h1>

</div>
      <div className="contact-wrapper">

        <form className="contact-card" onSubmit={handleSubmit}>

          <div className="input-box">
            <FaUser />
            <input type="text" placeholder="نام شما" />
          </div>

          <div className="input-box">
            <FaEnvelope />
            <input type="email" placeholder="ایمیل" />
          </div>

          <div className="input-box">
            <FaPen />
            <input type="text" placeholder="موضوع" />
          </div>

          <textarea placeholder="پیام شما..." />

          <button type="submit">
            <FaPaperPlane />
            ارسال پیام
          </button>

        </form>

        <div className="contact-info">

          <div className="info-item">
            <FaTelegram />
            <a href="#"><span>Telegram</span></a>
          </div>

          <div className="info-item">
            <FaInstagram />
            <a href="#"><span>Instagram</span></a>
          </div>

          {/* <div className="info-item">
            <FaWhatsapp />
            <a href="#"><span>WhatsApp</span></a>
          </div> */}

          <div className="info-item">
            <FaGithub />
            <a href="#"><span>GitHub</span></a>
          </div>
          

        </div>

      </div>

    </section>
  );
}

export default Contact;