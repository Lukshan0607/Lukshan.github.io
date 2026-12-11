import { useRef, useState } from "react";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

const contactEmail = "lukshansadeepa@gmail.com";
const emailLink = "mailto:" + contactEmail;
const formspreeId = import.meta.env.VITE_FORMSPREE_FORM_ID?.trim();
const submissionUrl = formspreeId
  ? "https://formspree.io/f/" + encodeURIComponent(formspreeId)
  : "https://formsubmit.co/ajax/" + contactEmail;

function Contact() {
  const [status, setStatus] = useState("idle");
  const sending = useRef(false);

  async function sendMessage(event) {
    event.preventDefault();
    if (sending.current) return;

    const form = event.currentTarget;
    const data = new FormData(form);
    const name = data.get("name").trim();
    const email = data.get("email").trim();
    const subject = data.get("_subject").trim();
    const message = data.get("message").trim();

    if (!name || !subject || !message) {
      setStatus("invalid");
      return;
    }

    sending.current = true;
    setStatus("sending");
    try {
      const response = await fetch(submissionUrl, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new URLSearchParams(formspreeId
          ? { name, email, subject, message, _gotcha: data.get("_honey") }
          : {
            name, email, message,
            _subject: subject,
            _url: new URL("#contact", window.location.href).href,
            _captcha: "false",
            _honey: data.get("_honey"),
          }),
        signal: AbortSignal.timeout(15000),
      });
      const result = await response.json();
      if (/needs activation|activate (?:this|your|the) form|not (?:yet )?activated/i.test(result?.message ?? "")) {
        setStatus("activation");
        return;
      }
      const accepted = formspreeId ? result?.ok === true :
        result?.success === true || result?.success === "true";
      if (!response.ok || !accepted) {
        throw new Error("FormSubmit did not accept the message");
      }
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    } finally {
      sending.current = false;
    }
  }
  return (
    <section id="contact" className="contact-section">
      <div className="section-header">
        <h1>Get in touch</h1>
      </div>

      <div className="contact-grid">
        <form className="contact-form" onSubmit={sendMessage}>
          <input type="text" name="_honey" hidden tabIndex={-1} autoComplete="off" />

          <fieldset disabled={status === "sending"}>
            <div className="form-row">
              <label>
                Name
                <input type="text" name="name" autoComplete="name" placeholder="Your name" required />
              </label>
              <label>
                Email
                <input type="email" name="email" autoComplete="email" placeholder="Your email" required />
              </label>
            </div>

            <label>
              Subject
              <input type="text" name="_subject" placeholder="Subject" required />
            </label>

            <label>
              Message
              <textarea name="message" rows="6" placeholder="Your message" required />
            </label>

            <button type="submit" className="btn btn-primary">
              {status === "sending" ? "Sending..." : "Send Message"}
            </button>
          </fieldset>
          <div role="status">
            {status === "sent" && <p>Thanks for reaching out. Your message was submitted.</p>}
            {status === "invalid" && <p>Enter your name, a subject, and a message.</p>}
            {status === "activation" && <p>The contact form is awaiting activation. Please try again later.</p>}
            {status === "error" && <p>We couldn't submit your message. Your entries are still here if you'd like to try again.</p>}
          </div>
        </form>

        <div className="contact-card card">
          <h3>Email and profiles</h3>
          <a className="contact-email" href={emailLink}>
            {contactEmail}
          </a>

          <div className="contact-links">
            <a
              href="https://github.com/Lukshan0607"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <FaGithub />
            </a>
            <a
              href="https://www.linkedin.com/in/lukshan-karunarathna-219b58320/?skipRedirect=true"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <FaLinkedin />
            </a>
            <a href={emailLink} aria-label="Email">
              <FaEnvelope />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
