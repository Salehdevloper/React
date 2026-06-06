import { useContext } from "react";
import { LanguageContext } from "./context/LanguageContext";
import { useTranslate } from "./hooks/useTranslate";

export default function AutoTranslate({ children }) {
  const { lang } = useContext(LanguageContext);
  const text = useTranslate(children, lang);

  return <>{text}</>;
}