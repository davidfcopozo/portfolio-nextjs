import Link from "next/link";
import { FiCoffee } from "react-icons/fi";

function Footer({ language }: { language: "en" | "es" }) {
  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <Link
          href="https://github.com/davidfcopozo/"
          target="_blank"
          rel="noopener noreferrer"
          className="footer-link"
        >
          <span>
            {language === "en"
              ? "Built by David Francisco with"
              : "Desarrollado por David Francisco con"}
          </span>
          <FiCoffee aria-hidden="true" />
        </Link>
        <a className="footer-email" href="mailto:davidfco.pozo@gmail.com">
          davidfco.pozo@gmail.com
        </a>
      </div>
    </footer>
  );
}

export default Footer;
