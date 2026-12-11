import { motion } from "framer-motion";
import "./Testimonials.css";

const LUXURY_EASE = [0.22, 1, 0.36, 1];

const testimonials = [
  {
    name: "Dipesh Koirala",
    initials: "DK",
    role: "Instructor, Lecturer & AI Engineer",
    text: "Govinda built a CRM backend that scaled without a hitch. His grasp of Django and clean API design stood out immediately.",
    rating: 5,
    company: "",
  },
  {
    name: "Prakash Adhikari",
    initials: "PA",
    role: "Lecturer",
    text: "He delivered a complex PostgreSQL-backed system ahead of schedule and communicated clearly at every step.",
    rating: 5,
    company: "",
  },
  {
    name: "Aarav Sharma",
    initials: "AS",
    role: "Startup Founder",
    text: "Reliable, detail-oriented, and genuinely invested in getting the architecture right. Would work with him again.",
    rating: 5,
    company: "TechNova Solutions",
  },
];

export default function Testimonials() {
  return (
    <section className="testimonials" id="testimonials">
      <div className="testimonials-full-wrap">
        <motion.div
          className="testimonials-header"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.7, ease: LUXURY_EASE }}
        >
          <div>
            <span className="section-eyebrow">04 / Endorsements</span>
            <h2>What Collaborators Say</h2>
          </div>
          <p>Feedback from instructors, founders, and engineering mentors I&apos;ve built with.</p>
        </motion.div>

        <div className="testimonials-grid">
          {testimonials.map((item, index) => (
            <motion.article
              key={item.name}
              className="testimonial-card"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.6, delay: index * 0.09, ease: LUXURY_EASE }}
            >
              <div>
                <div className="testimonial-top">
                  <span className="quote-badge">&ldquo;</span>
                  <div className="stars" aria-label={`${item.rating} out of 5 stars`}>
                    {"★".repeat(item.rating)}
                  </div>
                </div>

                <p className="testimonial-text" style={{ marginTop: "1.25rem" }}>
                  &ldquo;{item.text}&rdquo;
                </p>
              </div>

              <div className="testimonial-author">
                <div className="author-monogram">{item.initials}</div>
                <div>
                  <h4>{item.name}</h4>
                  <p>{item.role}</p>
                  {item.company && (
                    <span className="testimonial-company">{item.company}</span>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}