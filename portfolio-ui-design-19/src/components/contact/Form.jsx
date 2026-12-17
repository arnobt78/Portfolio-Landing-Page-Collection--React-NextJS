"use client";
import React from "react";
import { useForm } from "react-hook-form";
import { Toaster, toast } from "sonner";
import { motion } from "framer-motion";

// Form entrance animation
const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.3,
      delayChildren: 0.2,
    },
  },
};

const item = {
  hidden: { scale: 0 },
  show: { scale: 1 },
};

// The showcase form is intentionally a demo and never sends a message.
export default function Form() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = () => {
    toast.info(
      "Form submissions are demo-only here. Please check out the final code repo to enable it. If you want to connect you can reach out to me via contact@arnobmahmud.com.",
    );
  };

  return (
    <>
      <Toaster richColors={true} />
      {/* Prevent native GET submission from exposing a draft in the URL without JavaScript. */}
      <noscript>
        <style>{'.js-contact-form { display: none !important; }'}</style>
        <p className="text-center">This demo form requires JavaScript. You can email <a href="mailto:contact@arnobmahmud.com">contact@arnobmahmud.com</a> instead.</p>
      </noscript>
      {/* Framer Motion variants for staggered field appearance */}
      <motion.form
        variants={container}
        initial={false}
        animate="show"
        noValidate
        onSubmit={handleSubmit(onSubmit)}
        className="js-contact-form max-w-md w-full flex flex-col items-center justify-center space-y-4"
      >
        <label className="sr-only" htmlFor="contact-name">Name</label>
        <motion.input
          variants={item}
          id="contact-name"
          autoComplete="name"
          aria-invalid={!!errors.name}
          aria-describedby={errors.name ? "contact-name-error" : undefined}
          type="text"
          placeholder="name"
          {...register("name", {
            required: "This field is required!",
            minLength: {
              value: 3,
              message: "Name should be at least 3 characters long.",
            },
          })}
          className="w-full p-2 rounded-md shadow-lg text-foreground focus:outline-none focus:ring-2 focus:ring-accent/50 custom-bg"
        />
        {errors.name && (
          <span id="contact-name-error" role="alert" className="inline-block self-start text-accent">
            {errors.name.message}
          </span>
        )}
        <label className="sr-only" htmlFor="contact-email">Email</label>
        <motion.input
          variants={item}
          id="contact-email"
          autoComplete="email"
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? "contact-email-error" : undefined}
          type="email"
          placeholder="email"
          {...register("email", {
            required: "This field is required!",
            pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "Enter a valid email address." },
          })}
          className="w-full p-2 rounded-md shadow-lg text-foreground focus:outline-none focus:ring-2 focus:ring-accent/50 custom-bg"
        />
        {errors.email && (
          <span id="contact-email-error" role="alert" className="inline-block self-start text-accent">
            {errors.email.message}
          </span>
        )}
        <label className="sr-only" htmlFor="contact-message">Message</label>
        <motion.textarea
          variants={item}
          id="contact-message"
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? "contact-message-error" : undefined}
          placeholder="message"
          {...register("message", {
            required: "This field is required!",
            maxLength: {
              value: 500,
              message: "Message should be less than 500 characters",
            },
            minLength: {
              value: 50,
              message: "Message should be more than 50 characters",
            },
          })}
          className="w-full p-2 rounded-md shadow-lg text-foreground focus:outline-none focus:ring-2 focus:ring-accent/50 custom-bg"
        />
        {errors.message && (
          <span id="contact-message-error" role="alert" className="inline-block self-start text-accent">
            {errors.message.message}
          </span>
        )}

        <motion.input
          variants={item}
          value="Cast your message!"
          className="px-10 py-4 rounded-md shadow-lg bg-background border border-accent/30 border-solid
      hover:shadow-glass-sm backdrop-blur-sm text-foreground focus:outline-none focus:ring-2 focus:ring-accent/50 cursor-pointer capitalize
      "
          type="submit"
        />
      </motion.form>
    </>
  );
}
