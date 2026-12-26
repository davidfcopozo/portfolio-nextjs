import Link from "next/link";
import { FiMail } from "react-icons/fi";
import { motion } from "framer-motion";
import ContactForm from "@/components/ContactForm";
import { useInView } from "react-intersection-observer";
import contactSectionData from "@/data/contactSectionData.json";

const Contact = ({
  id,
  onVisible,
  language,
}: {
  id: string;
  onVisible: (id: string) => void;
  language: "en" | "es";
}) => {
  const { ref } = useInView({
    threshold: 0.35,
    onChange: (inView) => inView && onVisible(id),
  });

  return (
    <motion.section
      ref={ref}
      className="contact"
      id={id}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.45 }}
    >
      <div className="contact-intro">
        <h2 className="contact-sub-title">{contactSectionData.title[language]}</h2>
        <p className="contact-text">
          {language === "en"
            ? "Have a project in mind or want to collaborate? Feel free to send me an email or drop a message here."
            : "¿Tienes un proyecto en mente o quieres colaborar? Escríbeme un correo o déjame un mensaje aquí."}
        </p>
        <Link className="btn btn-outline contact-cta" href="mailto:davidfco.pozo@gmail.com">
          <FiMail aria-hidden="true" />
          {contactSectionData.button[language]}
        </Link>
      </div>
      <ContactForm language={language} />
    </motion.section>
  );
};

export default Contact;
