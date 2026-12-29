/**
 * Contact: form (name, email, service, budget, idea) with client-side validation.
 * Frontend-only demo: entries are neither sent nor stored.
 * budget: only digits allowed (regex in handleChange). Required fields: name, email, service, idea; budget required unless service is "Others".
 */
// Importing React's useState hook for managing component state
import { useState } from "react";

// Importing motion component from Framer Motion for animations
import { motion } from "framer-motion";

// Importing Particles Background (same as Home component)
import ParticlesBackground from "../components/ParticlesBackground.jsx";

// Importing the contact image asset
import Astra from "../assets/astra-optimized.webp";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    service: "",
    budget: "",
    idea: "",
  });

  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (status) setStatus("");

    if (name === "budget" && value && !/^\d+$/.test(value)) return;

    setFormData((p) => ({ ...p, [name]: value, ...(name === "service" && value === "Others" ? { budget: "" } : {}) }));

    if (errors[name]) setErrors((p) => ({ ...p, [name]: "" }));
  };

  /* Validates required fields and budget (required unless service is "Others"); returns true if valid. */
  const validateForm = () => {
    const required = ["name", "email", "service", "idea"];
    const newErrors = {};

    required.forEach(
      (f) => !formData[f].trim() && (newErrors[f] = "Fill this field"),
    );

    if (formData.service !== "Others" && !formData.budget.trim())
      newErrors.budget = "Fill this field";

    setErrors(newErrors);
    return !Object.keys(newErrors).length;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) setStatus("demo");
  };

  return (
    <section
      id="contact"
      className="w-full min-h-screen relative bg-black overflow-hidden text-white py-20 px-6 md:px-20 flex flex-col md:flex-row items-center gap-10"
    >
      {/* Particles Background */}
      <ParticlesBackground />

      {/* Contact Section Content */}
      <div className="relative z-10 w-full flex flex-col md:flex-row items-center gap-10">
        {/* Left Animated Image Section */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="w-full md:w-1/2 flex justify-center"
        >
          <motion.img
            src={Astra}
            loading="lazy"
            alt="Contact"
            className="floating-card w-72 md:w-140 rounded-2xl shadow-lg object-cover"
          />
        </motion.div>

        {/* Right Side Contact Form */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="w-full md:w-1/2 bg-white/5 p-8 rounded-2xl shadow-lg border border-white/10"
        >
          <h2 className="text-3xl font-bold mb-6">Let’s Work Together</h2>

          <p className="text-sm text-gray-300 mb-5">Demo only: messages are not sent or stored.</p>
          <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
            {/* Name field */}
            <div className="flex flex-col">
              <label htmlFor="name" className="mb-1">
                Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="name"
                id="name"
                aria-required="true"
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? "name-error" : undefined}
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
                className={`p-3 rounded-md bg-white/10 border ${
                  errors.name ? "border-red-500" : "border-gray-500"
                } text-white focus:outline-none focus:border-blue-500`}
              />
              {errors.name && (
                <p id="name-error" className="text-red-500 text-xs">{errors.name}</p>
              )}
            </div>

            {/* Email field */}
            <div className="flex flex-col">
              <label htmlFor="email" className="mb-1">
                Email <span className="text-red-500">*</span>
              </label>
              <input
                type="email"
                name="email"
                id="email"
                aria-required="true"
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? "email-error" : undefined}
                placeholder="Your Email"
                value={formData.email}
                onChange={handleChange}
                className={`p-3 rounded-md bg-white/10 border ${
                  errors.email ? "border-red-500" : "border-gray-500"
                } text-white focus:outline-none focus:border-blue-500`}
              />
              {errors.email && (
                <p id="email-error" className="text-red-500 text-xs">{errors.email}</p>
              )}
            </div>

            {/* Service dropdown */}
            <div className="flex flex-col">
              <label htmlFor="service" className="mb-1">
                Service Needed <span className="text-red-500">*</span>
              </label>

              <select
                name="service"
                id="service"
                aria-required="true"
                aria-invalid={Boolean(errors.service)}
                aria-describedby={errors.service ? "service-error" : undefined}
                value={formData.service}
                onChange={handleChange}
                className={`p-3 rounded-md bg-white/10 border ${
                  errors.service ? "border-red-500" : "border-gray-500"
                } focus:outline-none focus:border-blue-500`}
              >
                <option value="" disabled>
                  Something in mind?
                </option>
                <option value="Web Development" className="text-black">
                  Web Development
                </option>
                <option value="Mobile Application" className="text-black">
                  Mobile Application
                </option>
                <option value="Others" className="text-black">
                  Others
                </option>
              </select>

              {errors.service && (
                <p id="service-error" className="text-red-500 text-xs">{errors.service}</p>
              )}
            </div>

            {/* Budget field */}
            {formData.service && formData.service !== "Others" && (
              <div className="flex flex-col">
                <label htmlFor="budget" className="mb-1">
                  Budget <span className="text-red-500">*</span>
                </label>

                <input
                  type="text"
                  name="budget"
                  id="budget"
                aria-required="true"
                aria-invalid={Boolean(errors.budget)}
                aria-describedby={errors.budget ? "budget-error" : undefined}
                    placeholder="Your Budget"
                  value={formData.budget}
                  onChange={handleChange}
                  className={`p-3 rounded-md bg-white/10 border ${
                    errors.budget ? "border-red-500" : "border-gray-500"
                  } text-white focus:outline-none focus:border-blue-500`}
                />

                {errors.budget && (
                  <p id="budget-error" className="text-red-500 text-xs">{errors.budget}</p>
                )}
              </div>
            )}

            {/* Idea textarea */}
            <div className="flex flex-col">
              <label htmlFor="idea" className="mb-1">
                Idea <span className="text-red-500">*</span>
              </label>

              <textarea
                name="idea"
                id="idea"
                aria-required="true"
                aria-invalid={Boolean(errors.idea)}
                aria-describedby={errors.idea ? "idea-error" : undefined}
                rows={5}
                placeholder="Enter your idea"
                value={formData.idea}
                onChange={handleChange}
                className={`p-3 rounded-md bg-white/10 border ${
                  errors.idea ? "border-red-500" : "border-gray-500"
                } text-white focus:outline-none focus:border-blue-500`}
              />

              {errors.idea && (
                <p id="idea-error" className="text-red-500 text-xs">{errors.idea}</p>
              )}
            </div>

            {status === "demo" && (
              <p role="status" aria-live="polite" className="text-sm text-gray-300">
                Demo only: your message was not sent or stored.
              </p>
            )}

            {/* Submit button */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              type="submit"
              className="
                bg-blue-600 
                hover:bg-blue-700 
                disabled:opacity-60 
                text-white 
                py-3 
                rounded-md 
                font-semibold 
                transition
              "
            >
              Send Message
            </motion.button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
