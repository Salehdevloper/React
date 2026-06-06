import "./FloatingButton.css";

import { useState } from "react";

import { FaLanguage } from "react-icons/fa";

function FloatingButton() {

  const [lang, setLang] = useState("FA");

  const toggleLang = () => {

    setLang(prev => prev === "FA" ? "EN" : "FA");
  };

  return (

    <div className="floating-btn" onClick={toggleLang}>

      <FaLanguage />

      <span>{lang}</span>

    </div>

  );
}

export default FloatingButton;