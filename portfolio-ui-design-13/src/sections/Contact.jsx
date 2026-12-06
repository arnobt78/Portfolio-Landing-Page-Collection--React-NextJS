/**
 * Contact: form (name, email, service, budget, idea) with client-side validation.
 * If VITE_SERVICE_ID, VITE_TEMPLATE_ID, and VITE_PUBLIC_KEY are set, submits via EmailJS; otherwise shows "demo mode" message.
 * budget: only digits allowed (regex in handleChange). Required fields: name, email, service, idea; budget required unless service is "Others".
 */
// Importing React's useState hook for managing component state
import { useRef, useState } from "react";

// Importing motion component from Framer Motion for animations
import { motion } from "framer-motion";

// Importing EmailJS SDK (client-side email sending; no backend required)
import emailjs from "@emailjs/browser";

// Importing Particles Background (same as Home component)
import ParticlesBackground from "../components/ParticlesBackground.jsx";

// Importing the contact image asset
import Astra from "../assets/Astra.png";

export default function Contact() {
  // These identifiers are public browser configuration, not private credentials.
  const SERVICE_ID = import.meta.env.VITE_SERVICE_ID;
  const TEMPLATE_ID = import.meta.env.VITE_TEMPLATE_ID;
  const PUBLIC_KEY = import.meta.env.VITE_PUBLIC_KEY;
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    service: "",
    budget: "",
    idea: "",
  });

  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("");
  const sending = useRef(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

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

  /* If any EmailJS env var is missing, we skip sending and show demo message instead of calling the API. */
  const hasEmailJsConfig =
    SERVICE_ID && TEMPLATE_ID && PUBLIC_KEY;

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (sending.current || !validateForm()) return;

    if (!hasEmailJsConfig) {
      setStatus("demo");
      return;
    }

    sending.current = true;
    setStatus("sending");

    try {
      await emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        {
          ...formData,
          from_name: formData.name,
          reply_to: formData.email,
        },
        { publicKey: PUBLIC_KEY },
      );

      setStatus("success");
      setFormData({ name: "", email: "", service: "", budget: "", idea: "" });
    } catch {
      setStatus("error");
    } finally {
      sending.current = false;
    }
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
            className="w-72 md:w-140 rounded-2xl shadow-lg object-cover"
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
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
                disabled={status === "sending"}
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
                disabled={status === "sending"}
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
                disabled={status === "sending"}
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
                  disabled={status === "sending"}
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
                disabled={status === "sending"}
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

            {/* Status message */}
            {status && (
              <p role="status" aria-live="polite"
                className={`text-sm ${
                  status === "success"
                    ? "text-green-400"
                    : status === "error"
                      ? "text-red-400"
                      : status === "demo"
                        ? "text-gray-400"
                        : "text-yellow-400"
                }`}
              >
                {status === "sending"
                  ? "Sending..."
                  : status === "success"
                    ? "Message sent successfully ✅"
                    : status === "demo"
                      ? "Demo only: your message was not sent or stored."
                      : "Something went wrong ❌"}
              </p>
            )}

            {/* Submit button */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              disabled={status === "sending"}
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
              {status === "sending" ? "Sending..." : "Send Message"}
            </motion.button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
