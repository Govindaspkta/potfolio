import { useState } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";
import { playSound } from "../utils/sounds";
import "./Contact.css";

const LUXURY_EASE = [0.22, 1, 0.36, 1];

emailjs.init("P3WrhznaY4EfsT1eH");

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleFocus = () => {
    playSound("hover");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      await emailjs.send("service_wf1dt7q", "template_48x87yn", {
        name: formData.name,
        email: formData.email,
        message: formData.message,
      });

      playSound("success");
      setSuccess(true);
      setFormData({ name: "", email: "", message: "" });
      setTimeout(() => setSuccess(false), 5000);
    } catch (err) {
      console.error("Error:", err);
      setError("Failed to send message. Please try again or email directly.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="contact" id="contact">
      <div className="contact-full-wrap">
        <div className="contact-grid">
          {/* Left Editorial Pitch & Channels */}
          <motion.div
            className="contact-info"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.7, ease: LUXURY_EASE }}
          >
            <div>
              <span className="section-eyebrow">05 / Collaborate</span>
              <h2>Let&apos;s Build Something Resilient.</h2>
            </div>

            <p className="contact-subtitle">
              Whether you need a scalable Django backend, a custom REST API, or an engineering partner for your next product—drop a message and I&apos;ll get back to you promptly.
            </p>

            <div className="contact-channels">
              <a
                href="mailto:sapgovinda05@gmail.com"
                className="channel-card"
                onMouseEnter={() => playSound("hover")}
              >
                <span className="channel-icon">📧</span>
                <div className="channel-meta">
                  <span>Direct Email</span>
                  <strong>sapgovinda05@gmail.com</strong>
                </div>
              </a>

              <a
                href="tel:+9779843974443"
                className="channel-card"
                onMouseEnter={() => playSound("hover")}
              >
                <span className="channel-icon">📱</span>
                <div className="channel-meta">
                  <span>Phone / WhatsApp</span>
                  <strong>+977 9843974443</strong>
                </div>
              </a>

              <div className="channel-card">
                <span className="channel-icon">📍</span>
                <div className="channel-meta">
                  <span>Base Location</span>
                  <strong>Kathmandu, Nepal (UTC +5:45)</strong>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Form Card */}
          <motion.div
            className="contact-form-card"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.7, delay: 0.1, ease: LUXURY_EASE }}
          >
            {success && (
              <motion.div
                className="success-message"
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
              >
                ✅ Message sent successfully! I&apos;ll reply soon.
              </motion.div>
            )}
            {error && (
              <motion.div
                className="error-message"
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
              >
                ❌ {error}
              </motion.div>
            )}

            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-field">
                <label htmlFor="contact-name">Your Name</label>
                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  placeholder="e.g. Aarav Sharma"
                  value={formData.name}
                  onChange={handleChange}
                  onFocus={handleFocus}
                  required
                  disabled={loading}
                />
              </div>

              <div className="form-field">
                <label htmlFor="contact-email">Email Address</label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  placeholder="you@company.com"
                  value={formData.email}
                  onChange={handleChange}
                  onFocus={handleFocus}
                  required
                  disabled={loading}
                />
              </div>

              <div className="form-field">
                <label htmlFor="contact-message">Project Details or Message</label>
                <textarea
                  id="contact-message"
                  name="message"
                  placeholder="Tell me about your backend architecture, timeline, or idea..."
                  rows="5"
                  value={formData.message}
                  onChange={handleChange}
                  onFocus={handleFocus}
                  required
                  disabled={loading}
                />
              </div>

              <button type="submit" className="btn-submit" disabled={loading}>
                {loading ? "Sending Message..." : "Send Message ↗"}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}