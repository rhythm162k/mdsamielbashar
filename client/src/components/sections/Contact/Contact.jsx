import { AVAILABLE, PROFILE } from "../../../data/content";
import useInView from "../../../hooks/useInView";
import Reveal from "../../ui/Reveal";
import PulseDot from "../../ui/PulseDot";
import ContactForm from "./ContactForm";
import "./Contact.css";

// Kinetic letter-rise wordmark echoing bzmgraphics.com's [data-letter-reveal].
function Wordmark({ text }) {
  const [ref, seen] = useInView();
  return (
    <p ref={ref} className={`wordmark ${seen ? "in" : ""}`}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {[...text].map((ch, i) => (
          <span className="wm-mask" key={i}>
            <span className="wm-char" style={{ "--i": i }}>
              {ch}
            </span>
          </span>
        ))}
      </span>
    </p>
  );
}

export default function Contact() {
  return (
    <footer className="contact" id="contact">
      <div className="contact-split">
        <Reveal className="contact-left">
          <div className="contact-left-top">
            <p className="eyebrow">05 / Get In Touch</p>
            {AVAILABLE.open && (
              <p className="status contact-status">
                <PulseDot />
                <span>{AVAILABLE.label}</span>
              </p>
            )}
            <h2 className="h2 contact-title">
              Let&apos;s <span className="serif-italic">talk.</span>
            </h2>
            <p className="lead">
              If you&apos;re hiring, collaborating, or just want to say hello,
              my inbox is open.
            </p>
          </div>

          <div className="contact-direct">
            <p className="side-label">Direct email</p>
            <a className="mail" href={`mailto:${PROFILE.email}`}>
              {PROFILE.email}
            </a>

            <div className="socials">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub ↗
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn ↗
              </a>
            </div>
            <p className="where">{PROFILE.location}</p>
          </div>
        </Reveal>

        <Reveal className="contact-right" delay={100}>
          <div className="form-card">
            <p className="form-card-label">Send a message</p>
            <ContactForm />
          </div>
        </Reveal>
      </div>

      <div className="wrap contact-bottom">
        <Wordmark text={PROFILE.short.toUpperCase()} />

        <div className="foot">
          <span>
            © {new Date().getFullYear()} {PROFILE.name}
          </span>
          <span className="foot-quote">Stay hungry, Stay foolish</span>
          <a href="#top" className="back-top">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
