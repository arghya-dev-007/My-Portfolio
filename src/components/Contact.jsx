import { useState } from "react";
import { motion } from "framer-motion";
import {
  Send,
  Mail,
  MapPin,
  CheckCircle,
  AlertCircle,
  RefreshCw,
  Loader2,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./Icons";
import SectionHeading from "./SectionHeading";
import { personalInfo } from "../data/personalInfo";

const EASE = [0.22, 1, 0.36, 1];

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
    _gotcha: "",
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | success | error
  const [statusMessage, setStatusMessage] = useState("");

  const validate = () => {
    const newErrors = {};
    const trimmedName = formData.name.trim();
    const trimmedEmail = formData.email.trim();
    const trimmedMessage = formData.message.trim();

    if (!trimmedName) {
      newErrors.name = "Name is required";
    } else if (trimmedName.length < 2) {
      newErrors.name = "Name must be at least 2 characters";
    }

    if (!trimmedEmail) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      newErrors.email = "Please enter a valid email address";
    }

    if (!trimmedMessage) {
      newErrors.message = "Message is required";
    } else if (trimmedMessage.length < 10) {
      newErrors.message = "Message must be at least 10 characters";
    }

    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
    if (status === "error") {
      setStatus("idle");
      setStatusMessage("");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status === "sending") return;

    const newErrors = validate();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // Anti-spam honeypot detection
    if (formData._gotcha) {
      setStatus("success");
      setStatusMessage("Your message has been sent.");
      setFormData({ name: "", email: "", message: "", _gotcha: "" });
      setTimeout(() => {
        setStatus("idle");
        setStatusMessage("");
      }, 5000);
      return;
    }

    setStatus("sending");
    setStatusMessage("");

    try {
      const response = await fetch("https://formspree.io/f/mwlpklzr", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          message: formData.message.trim(),
        }),
      });

      if (response.ok) {
        setStatus("success");
        setStatusMessage("Your message has been sent. I will get back to you soon.");
        setFormData({ name: "", email: "", message: "", _gotcha: "" });
        setErrors({});
        setTimeout(() => {
          setStatus("idle");
          setStatusMessage("");
        }, 6000);
      } else {
        const data = await response.json().catch(() => null);
        let errorMsg = "Failed to send message. Please try again later.";
        if (data?.errors && Array.isArray(data.errors) && data.errors.length > 0) {
          errorMsg = data.errors.map((err) => err.message).join(", ");
        } else if (data?.error) {
          errorMsg = data.error;
        }
        setStatus("error");
        setStatusMessage(errorMsg);
      }
    } catch (err) {
      console.error("Contact form error:", err);
      setStatus("error");
      setStatusMessage("Network error. Check your connection and try again.");
    }
  };

  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: personalInfo.email,
      href: `mailto:${personalInfo.email}`,
    },
    {
      icon: GithubIcon,
      label: "GitHub",
      value: "View profile",
      href: personalInfo.github,
    },
    {
      icon: LinkedinIcon,
      label: "LinkedIn",
      value: "Connect",
      href: personalInfo.linkedin,
    },
    {
      icon: MapPin,
      label: "Location",
      value: personalInfo.location,
      href: null,
    },
  ];

  const inputClasses = (field) =>
    `w-full px-4 py-2.5 rounded-lg bg-surface-900 light:bg-white border text-sm text-surface-100 light:text-surface-900 placeholder:text-surface-500 light:placeholder:text-surface-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-400 light:focus-visible:ring-primary-600 transition-colors disabled:opacity-60 disabled:cursor-not-allowed ${
      errors[field]
        ? "border-red-500/60 light:border-red-500"
        : "border-[rgba(238,240,245,0.12)] light:border-[rgba(17,24,39,0.14)] focus:border-primary-400 light:focus:border-primary-600"
    }`;

  return (
    <section
      id="contact"
      className="section-padding border-t border-[rgba(238,240,245,0.06)] light:border-[rgba(17,24,39,0.08)]"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Contact"
          subtitle="Have a question or want to work together? Send a message."
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, ease: EASE }}
          >
            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              {/* Formspree honeypot field for bot protection */}
              <input
                type="text"
                name="_gotcha"
                value={formData._gotcha}
                onChange={handleChange}
                className="hidden"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
              />

              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-sm font-medium text-surface-300 light:text-surface-700 mb-1.5"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  disabled={status === "sending"}
                  placeholder="Your name"
                  className={inputClasses("name")}
                  autoComplete="name"
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? "contact-name-error" : undefined}
                />
                {errors.name && (
                  <p id="contact-name-error" className="mt-1.5 text-xs text-red-400 light:text-red-600 flex items-center gap-1.5">
                    <AlertCircle size={13} strokeWidth={1.5} aria-hidden="true" />
                    <span>{errors.name}</span>
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-sm font-medium text-surface-300 light:text-surface-700 mb-1.5"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  disabled={status === "sending"}
                  placeholder="you@example.com"
                  className={inputClasses("email")}
                  autoComplete="email"
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? "contact-email-error" : undefined}
                />
                {errors.email && (
                  <p id="contact-email-error" className="mt-1.5 text-xs text-red-400 light:text-red-600 flex items-center gap-1.5">
                    <AlertCircle size={13} strokeWidth={1.5} aria-hidden="true" />
                    <span>{errors.email}</span>
                  </p>
                )}
              </div>

              <div>
                <div className="flex justify-between items-center mb-1.5">
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-medium text-surface-300 light:text-surface-700"
                  >
                    Message
                  </label>
                  {formData.message.length > 0 && (
                    <span className="font-mono text-xs tabular-nums text-surface-500 light:text-surface-600">
                      {formData.message.trim().length} chars
                    </span>
                  )}
                </div>
                <textarea
                  id="contact-message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  disabled={status === "sending"}
                  placeholder="Tell me about your project or question."
                  rows={5}
                  className={`${inputClasses("message")} resize-none`}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? "contact-message-error" : undefined}
                />
                {errors.message && (
                  <p id="contact-message-error" className="mt-1.5 text-xs text-red-400 light:text-red-600 flex items-center gap-1.5">
                    <AlertCircle size={13} strokeWidth={1.5} aria-hidden="true" />
                    <span>{errors.message}</span>
                  </p>
                )}
              </div>

              {/* Status alerts */}
              {status === "success" && (
                <motion.div
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2, ease: EASE }}
                  role="status"
                  aria-live="polite"
                  className="p-4 rounded-lg bg-emerald-500/10 light:bg-emerald-50 border border-emerald-500/30 light:border-emerald-200 text-sm flex items-start gap-3"
                >
                  <CheckCircle size={16} strokeWidth={1.5} className="shrink-0 mt-0.5 text-emerald-400 light:text-emerald-700" aria-hidden="true" />
                  <div>
                    <p className="font-medium text-emerald-300 light:text-emerald-900">Message sent</p>
                    <p className="text-xs text-emerald-400 light:text-emerald-800 mt-0.5 leading-relaxed">
                      {statusMessage || "I will get back to you shortly."}
                    </p>
                  </div>
                </motion.div>
              )}

              {status === "error" && (
                <motion.div
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2, ease: EASE }}
                  role="alert"
                  aria-live="assertive"
                  className="p-4 rounded-lg bg-red-500/10 light:bg-red-50 border border-red-500/30 light:border-red-200 text-sm flex items-start gap-3"
                >
                  <AlertCircle size={16} strokeWidth={1.5} className="shrink-0 mt-0.5 text-red-400 light:text-red-700" aria-hidden="true" />
                  <div>
                    <p className="font-medium text-red-300 light:text-red-900">Unable to send message</p>
                    <p className="text-xs text-red-400 light:text-red-800 mt-0.5 leading-relaxed">
                      {statusMessage || "Check your connection and try again, or email directly."}
                    </p>
                  </div>
                </motion.div>
              )}

              <button
                type="submit"
                disabled={status === "sending"}
                className="btn-primary w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium rounded-lg transition-colors cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {status === "sending" ? (
                  <>
                    <Loader2 size={16} strokeWidth={1.5} className="animate-spin" aria-hidden="true" />
                    <span>Sending...</span>
                  </>
                ) : status === "success" ? (
                  <>
                    <CheckCircle size={16} strokeWidth={1.5} aria-hidden="true" />
                    <span>Sent</span>
                  </>
                ) : status === "error" ? (
                  <>
                    <RefreshCw size={16} strokeWidth={1.5} aria-hidden="true" />
                    <span>Try again</span>
                  </>
                ) : (
                  <>
                    <Send size={15} strokeWidth={1.5} aria-hidden="true" />
                    <span>Send message</span>
                  </>
                )}
              </button>
            </form>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.06, ease: EASE }}
            className="space-y-6"
          >
            <div>
              <h3 className="font-display text-lg font-medium text-surface-100 light:text-surface-900 mb-2">
                Open to opportunities
              </h3>
              <p className="text-sm text-surface-400 light:text-surface-600 leading-relaxed max-w-md">
                Reach out for internships, collaborations, open-source work, or
                technical discussions. Email is usually the fastest way to reach me.
              </p>
            </div>

            <div className="space-y-3">
              {contactInfo.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="flex items-center gap-4 p-4 rounded-xl card-dark"
                  >
                    <div className="w-9 h-9 rounded-lg border border-[rgba(238,240,245,0.1)] light:border-[rgba(17,24,39,0.1)] bg-surface-800/70 light:bg-surface-50 flex items-center justify-center text-surface-300 light:text-surface-700 shrink-0">
                      <Icon size={16} strokeWidth={1.5} aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-surface-500 light:text-surface-600">
                        {item.label}
                      </p>
                      {item.href ? (
                        <a
                          href={item.href}
                          target={item.label !== "Email" ? "_blank" : undefined}
                          rel={item.label !== "Email" ? "noopener noreferrer" : undefined}
                          className="text-sm text-surface-100 light:text-surface-900 hover:text-primary-400 light:hover:text-primary-600 transition-colors break-words inline-block py-0.5"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <span className="text-sm text-surface-100 light:text-surface-900 break-words">
                          {item.value}
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
