import { useState } from "react";
import {
  Mail,
  Phone,
  MapPin,
  FileText,
  Copy,
  Check,
  Send,
  Loader2,
  CheckCircle2,
  AlertCircle,
  ArrowUpRight,
} from "lucide-react";
import { PROFILE } from "../data/profile";
import "./Contact.css";

const API_BASE_URL = (
  import.meta.env.VITE_API_URL || "http://127.0.0.1:8000"
).replace(/\/+$/, "");

function GithubIcon() {
  return (
    <svg
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

function LinkedinIcon() {
  return (
    <svg
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState({
    loading: false,
    success: null,
    error: null,
    isNetworkError: false,
  });
  const [copiedField, setCopiedField] = useState(null);

  function handleChange(event) {
    setForm({
      ...form,
      [event.target.name]: event.target.value,
    });
  }

  async function handleCopy(field, value) {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = value;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "absolute";
      textarea.style.left = "-9999px";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }

    setCopiedField(field);
    window.setTimeout(() => {
      setCopiedField((current) => (current === field ? null : current));
    }, 2000);
  }

  function buildMailtoHref() {
    const subject = encodeURIComponent(
      form.subject || "Portfolio Inquiry — Software Engineer"
    );
    const bodyLines = [
      form.message || "Hi Sharan,",
      "",
      form.name ? `From: ${form.name}` : "",
      form.email ? `Reply-To: ${form.email}` : "",
    ]
      .filter((line, idx) => line !== "" || idx === 1)
      .join("\n");
    return `mailto:${PROFILE.email}?subject=${subject}&body=${encodeURIComponent(bodyLines)}`;
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setStatus({
      loading: true,
      success: null,
      error: null,
      isNetworkError: false,
    });

    try {
      const response = await fetch(`${API_BASE_URL}/api/contact/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const data = await response.json().catch(() => null);

      if (!response.ok) {
        let errorMsg = "Failed to send message. Please try again.";
        if (data && typeof data === "object") {
          const firstKey = Object.keys(data)[0];
          const val = data[firstKey];
          if (Array.isArray(val) && val.length > 0) {
            errorMsg = `${firstKey}: ${val[0]}`;
          } else if (typeof val === "string") {
            errorMsg = val;
          }
        }
        throw new Error(errorMsg);
      }

      setStatus({
        loading: false,
        success: "Thank you! Your message has been delivered successfully.",
        error: null,
        isNetworkError: false,
      });
      setForm({
        name: "",
        email: "",
        subject: "",
        message: "",
      });
    } catch (err) {
      const isNetworkError = err.name === "TypeError";
      const message = isNetworkError
        ? "Could not reach the message server right now. You can send your message directly using your email client below."
        : err.message || "An unexpected error occurred.";
      setStatus({
        loading: false,
        success: null,
        error: message,
        isNetworkError,
      });
    }
  }

  return (
    <section id="contact" className="page-section contact-page">
      <div className="container">
        <header className="page-header">
          <p className="eyebrow">05 / GET IN TOUCH</p>
          <h1 className="display-title">
            Let&apos;s Work <em>Together</em>
          </h1>
          <p className="lead-text">
            Open to Software Engineer roles, full-stack collaborations, and
            technical conversations. Feel free to reach out directly or send a
            note below.
          </p>
        </header>

        <div className="contact-grid">
          {/* Left Info Column */}
          <div className="contact-info-col">
            <div className="ed-card contact-availability">
              <div className="availability-top">
                <span className="chip chip-live">{PROFILE.availability}</span>
                <span className="availability-tz">IST · UTC+5:30</span>
              </div>
              <p className="availability-copy">
                Currently based in {PROFILE.location} and actively considering
                full-time engineering opportunities and impactful software
                builds.
              </p>
            </div>

            <div className="contact-cards-stack">
              {/* Email Card */}
              <div className="ed-card contact-detail-card">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="contact-detail-link"
                >
                  <span className="contact-detail-icon" aria-hidden="true">
                    <Mail size={18} />
                  </span>
                  <span className="contact-detail-text">
                    <small>Email</small>
                    <strong>{PROFILE.email}</strong>
                  </span>
                </a>
                <button
                  type="button"
                  className={`contact-copy-btn ${copiedField === "email" ? "is-copied" : ""}`}
                  onClick={() => handleCopy("email", PROFILE.email)}
                  aria-label="Copy email address"
                >
                  {copiedField === "email" ? (
                    <>
                      <Check size={14} aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy size={14} aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* Phone Card */}
              <div className="ed-card contact-detail-card">
                <a href={PROFILE.phoneHref} className="contact-detail-link">
                  <span className="contact-detail-icon" aria-hidden="true">
                    <Phone size={18} />
                  </span>
                  <span className="contact-detail-text">
                    <small>Phone</small>
                    <strong>{PROFILE.phone}</strong>
                  </span>
                </a>
                <button
                  type="button"
                  className={`contact-copy-btn ${copiedField === "phone" ? "is-copied" : ""}`}
                  onClick={() => handleCopy("phone", PROFILE.phone)}
                  aria-label="Copy phone number"
                >
                  {copiedField === "phone" ? (
                    <>
                      <Check size={14} aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy size={14} aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* Location Card */}
              <div className="ed-card contact-detail-card">
                <div className="contact-detail-link is-static">
                  <span className="contact-detail-icon" aria-hidden="true">
                    <MapPin size={18} />
                  </span>
                  <span className="contact-detail-text">
                    <small>Location</small>
                    <strong>{PROFILE.location}</strong>
                  </span>
                </div>
              </div>
            </div>

            {/* External Links */}
            <div className="contact-links-block">
              <span className="contact-kicker">PROFILES &amp; RESUME</span>
              <div className="contact-links-row">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline"
                >
                  <GithubIcon />
                  <span>GitHub</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline"
                >
                  <LinkedinIcon />
                  <span>LinkedIn</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
                <a
                  href={PROFILE.resumePdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                >
                  <FileText size={16} aria-hidden="true" />
                  <span>View Resume PDF</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Form Column */}
          <form className="ed-card contact-form-card" onSubmit={handleSubmit}>
            <div className="contact-form-header">
              <span className="contact-kicker">SEND A MESSAGE</span>
              <h2 className="contact-form-title">Direct Inquiry</h2>
            </div>

            <div className="contact-form-row">
              <div className="form-group">
                <label htmlFor="contact-name">Your Name</label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  placeholder="Jane Doe"
                  value={form.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="contact-email">Your Email</label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  placeholder="jane@company.com"
                  value={form.email}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="contact-subject">Subject</label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                placeholder="Software Engineer Opportunity"
                value={form.subject}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="contact-message">Message</label>
              <textarea
                id="contact-message"
                name="message"
                rows="5"
                placeholder="Share a brief note about the role, project, or question..."
                value={form.message}
                onChange={handleChange}
                required
              />
            </div>

            {status.success && (
              <div className="contact-status contact-status-success" role="status">
                <CheckCircle2 size={18} aria-hidden="true" />
                <span>{status.success}</span>
              </div>
            )}

            {status.error && (
              <div className="contact-status contact-status-error" role="alert">
                <div className="contact-error-row">
                  <AlertCircle size={18} aria-hidden="true" />
                  <span>{status.error}</span>
                </div>
                {status.isNetworkError && (
                  <a
                    href={buildMailtoHref()}
                    className="btn btn-outline contact-mailto-fallback"
                  >
                    <Mail size={15} aria-hidden="true" />
                    <span>Send via Email instead</span>
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                )}
              </div>
            )}

            <button
              type="submit"
              className="btn btn-accent contact-submit-btn"
              disabled={status.loading}
            >
              {status.loading ? (
                <>
                  <Loader2 size={16} className="contact-spin" aria-hidden="true" />
                  <span>Sending Message...</span>
                </>
              ) : (
                <>
                  <span>Send Message</span>
                  <Send size={16} aria-hidden="true" />
                </>
              )}
            </button>

            <p className="contact-form-note">
              Prefer email? Write directly to{" "}
              <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;
