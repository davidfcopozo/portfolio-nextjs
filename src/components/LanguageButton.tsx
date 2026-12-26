import { FiGlobe } from "react-icons/fi";

export default function LanguageButton({
  language,
  handleLanguageChange,
}: {
  language: "en" | "es";
  handleLanguageChange: (lang: "en" | "es") => void;
}) {
  const nextLanguage = language === "en" ? "es" : "en";

  return (
    <button
      aria-label={language === "en" ? "Cambiar idioma a español" : "Switch language to English"}
      className="language-button"
      onClick={() => handleLanguageChange(nextLanguage)}
      type="button"
    >
      <FiGlobe aria-hidden="true" />
      <span>{language.toUpperCase()}</span>
    </button>
  );
}
