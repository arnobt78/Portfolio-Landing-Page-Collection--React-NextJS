"use client";

/**
 * Contact section: contact info (email from data, location) + form that POSTs to Web3Forms API.
 * Form state: idle | loading | success | error. Requires NEXT_PUBLIC_WEB3FORMS_KEY for real submissions.
 */
import React, { useState, useCallback, useEffect, useRef } from "react";
import { portfolioData } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { motion } from "framer-motion";
import {
  TbMail,
  TbMapPin,
  TbSend,
  TbCircleCheck,
  TbAlertCircle,
} from "react-icons/tb";

export const ContactSection = React.memo(function ContactSection() {
  const [formState, setFormState] = useState<
    "idle" | "loading" | "success" | "error" | "demo"
  >("idle");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [errorMessage, setErrorMessage] = useState("");
  const pending = useRef(false);
  const mounted = useRef(false);
  const request = useRef<AbortController | null>(null);

  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
      request.current?.abort();
    };
  }, []);

  /** Submit to Web3Forms; on success reset form and show success message; on failure show error. */
  const handleSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      // A synchronous guard also covers repeated submits before React rerenders.
      if (pending.current) return;
      const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY?.trim();
      if (!accessKey || /^(access_key_here|your_access_key_here)$/i.test(accessKey)) {
        setErrorMessage("");
        setFormState("demo");
        return;
      }
      pending.current = true;
      const submitted = formData;
      const controller = new AbortController();
      let timedOut = false;
      // A timeout restores the form without retrying a potentially delivered message.
      const timeout = window.setTimeout(() => {
        timedOut = true;
        controller.abort();
      }, 15000);
      request.current = controller;
      setErrorMessage("");
      setFormState("loading");

      try {
        const response = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          signal: controller.signal,
          body: JSON.stringify({
            access_key: accessKey,
            name: submitted.name,
            email: submitted.email,
            message: submitted.message,
            subject: `New Contact Form Submission from ${submitted.name}`,
          }),
        });

        const data = await response.json();

        if (!mounted.current) return;
        if (response.ok && data.success === true) {
          setFormState("success");
          // Do not erase a draft edited while the submitted request was pending.
          setFormData((current) =>
            current.name === submitted.name && current.email === submitted.email && current.message === submitted.message
              ? { name: "", email: "", message: "" }
              : current,
          );
        } else {
          setErrorMessage("Failed to send message. Please try again.");
          setFormState("error");
        }
      } catch {
        if (mounted.current) {
          setErrorMessage(timedOut
            ? "The request timed out. Your message may have been sent; please check before trying again."
            : "Failed to send message. Please try again.");
          setFormState("error");
        }
      } finally {
        window.clearTimeout(timeout);
        pending.current = false;
        if (request.current === controller) request.current = null;
      }
    },
    [formData],
  );

  return (
    <section id="contact" className="pt-10 pb-20 bg-slate-950/50">
      <div className="container mx-auto px-4 xl:px-24">
        <SectionHeading
          title="Get In Touch"
          subtitle="Let's work together"
          center={false}
        />

        <div className="grid grid-cols-1 md:grid-cols-[2fr_3fr] gap-12">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="space-y-13"
          >
            <div className="space-y-4">
              <h3 className="text-2xl font-bold text-slate-100">
                Let&apos;s talk about your next project
              </h3>
              <p className="text-slate-400">
                Feel free to reach out for collaborations, freelance projects,
                or full-time opportunities. I&apos;d be happy to hear from you.
                Fill out the form or contact me directly via email to connect.
              </p>
            </div>

            <div className="space-y-4">
              <a
                href={`mailto:${portfolioData.social
                  .find((s) => s.platform === "Email")
                  ?.url.replace("mailto:", "")}`}
                className="flex items-center gap-4 text-slate-300 hover:text-primary transition-colors p-4 bg-slate-800/30 rounded-xl border border-slate-800"
              >
                <div className="bg-primary/10 p-3 rounded-full text-primary">
                  <TbMail size={24} />
                </div>
                <div>
                  <p className="text-sm text-slate-500">Email me at</p>
                  <p className="font-medium">
                    {portfolioData.social
                      .find((s) => s.platform === "Email")
                      ?.url.replace("mailto:", "")}
                  </p>
                </div>
              </a>

              <div className="flex items-center gap-4 text-slate-300 p-4 bg-slate-800/30 rounded-xl border border-slate-800">
                <div className="bg-secondary/10 p-3 rounded-full text-secondary">
                  <TbMapPin size={24} />
                </div>
                <div>
                  <p className="text-sm text-slate-500">Based in</p>
                  <p className="font-medium">Moon, Mars</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Simple Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-slate-800/30 p-4 rounded-2xl border border-slate-800"
          >
            <noscript><p>Please enable JavaScript to use the form, or use the email link.</p></noscript>
            <form className="space-y-4" onSubmit={handleSubmit} aria-busy={formState === "loading"}>
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-slate-400 mb-2"
                  >
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    required
                    value={formData.name}
                    onChange={(e) =>
                      setFormData((current) => ({ ...current, name: e.target.value }))
                    }
                    className="w-full h-14 bg-slate-950 border border-slate-800 rounded-lg px-4 py-2 text-slate-100 focus:outline-none focus:border-primary transition-colors"
                    placeholder="John Doe"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-slate-400 mb-2"
                  >
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    required
                    value={formData.email}
                    onChange={(e) =>
                      setFormData((current) => ({ ...current, email: e.target.value }))
                    }
                    className="w-full h-14 bg-slate-950 border border-slate-800 rounded-lg px-4 py-2 text-slate-100 focus:outline-none focus:border-primary transition-colors"
                    placeholder="john@example.com"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-slate-400 mb-2"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  required
                  value={formData.message}
                  onChange={(e) =>
                    setFormData((current) => ({ ...current, message: e.target.value }))
                  }
                  rows={4}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-3 text-slate-100 focus:outline-none focus:border-primary transition-colors resize-none"
                  placeholder="Tell me about your project..."
                />
              </div>

              {/* Success/Error Messages */}
              {formState === "demo" && (
                <div role="status" className="text-green-400 bg-green-400/10 border border-green-400/20 rounded-lg px-4 py-3">
                  Demo only: your message was not sent or stored.
                </div>
              )}
              {formState === "success" && (
                <div role="status" className="flex items-center gap-2 text-green-400 bg-green-400/10 border border-green-400/20 rounded-lg px-4 py-3">
                  <TbCircleCheck size={20} />
                  <span>
                    Message sent successfully! I&apos;ll get back to you soon.
                  </span>
                </div>
              )}

              {formState === "error" && (
                <div role="alert" className="flex items-center gap-2 text-red-400 bg-red-400/10 border border-red-400/20 rounded-lg px-4 py-3">
                  <TbAlertCircle size={20} />
                  <span>{errorMessage}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={formState === "loading"}
                className="w-full bg-gradient-to-r from-primary to-secondary text-white font-bold py-3 rounded-lg hover:shadow-lg hover:shadow-primary/25 transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {formState === "loading" ? (
                  <>Sending...</>
                ) : (
                  <>
                    Send Message <TbSend size={18} />
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
});
