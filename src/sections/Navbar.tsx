import Button from "@/components/Button";
import Logo from "@/components/Logo";
import Link from "next/link";
import { FiMenu, FiX } from "react-icons/fi";
import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import sectionLinks from "@/data/sectionLinks.json";
import LanguageButton from "@/components/LanguageButton";
import NavSocialIcons from "@/components/NavSocialIcons";

function Navbar({
  activeSection,
  language,
  handleLanguageChange,
}: {
  activeSection: string;
  language: "en" | "es";
  handleLanguageChange: (lang: "en" | "es") => void;
}) {
  const [navbarVisible, setNavbarVisible] = useState(false);
  const [responsiveNavVisible, setResponsiveNavVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => setNavbarVisible(window.scrollY > 24);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("menu-open", responsiveNavVisible);
    return () => document.body.classList.remove("menu-open");
  }, [responsiveNavVisible]);

  const closeMenu = () => setResponsiveNavVisible(false);

  return (
    <nav className={`site-nav ${navbarVisible ? "is-scrolled" : ""}`}>
      <div className="nav-shell">
        <motion.div className="brand" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <Link href="#hero" onClick={closeMenu} aria-label="David Francisco Home">
            <Logo />
          </Link>
        </motion.div>

        <div
          className={`nav-items-wrapper ${responsiveNavVisible ? "is-open" : ""}`}
          onClick={closeMenu}
        >
          <div
            className={`nav-items ${responsiveNavVisible ? "nav-responsive" : ""}`}
            id="primary-navigation"
          >
            <ul className="nav-items-list">
              {sectionLinks.map(({ name, link }, index) => (
                <motion.li
                  key={name[language]}
                  className="nav-items-list-item"
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25, delay: 0.15 + index * 0.04 }}
                >
                  <Link
                    href={link}
                    onClick={closeMenu}
                    className={`nav-items-list-item-link ${
                      activeSection === name.en.toLowerCase() ? "active" : ""
                    }`}
                  >
                    {name[language]}
                  </Link>
                </motion.li>
              ))}
            </ul>
            <div className="nav-actions">
              <NavSocialIcons />
              <div className="nav-actions-controls">
                <LanguageButton language={language} handleLanguageChange={handleLanguageChange} />
                <Button
                  text={language === "en" ? "Resume" : "Currículum"}
                  link={language === "en" ? "https://drive.google.com/file/d/1A3CU5NRgKrYcM9pcLLfDJmKNeap2iNfB/view" : "https://drive.google.com/file/d/1ralmqHF3OSBb1qfad0fzcSs-g1lMYLWr/view"}
                  target="_blank"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="nav-mobile-actions">
          <LanguageButton language={language} handleLanguageChange={handleLanguageChange} />
          <Button
            text={language === "en" ? "Resume" : "CV"}
            link={language === "en" ? "https://drive.google.com/file/d/1A3CU5NRgKrYcM9pcLLfDJmKNeap2iNfB/view" : "https://drive.google.com/file/d/1ralmqHF3OSBb1qfad0fzcSs-g1lMYLWr/view"}
            target="_blank"
          />
          <button
            type="button"
            className="nav-menu-toggle"
            onClick={() => setResponsiveNavVisible((visible) => !visible)}
            aria-label={responsiveNavVisible ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={responsiveNavVisible}
            aria-controls="primary-navigation"
          >
            {responsiveNavVisible ? <FiX aria-hidden="true" /> : <FiMenu aria-hidden="true" />}
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
