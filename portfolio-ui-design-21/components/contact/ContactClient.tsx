"use client";

import React, { useEffect, useRef, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Clock, Mail, MapPin, Phone, Send } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { AppearOnScroll } from "@/components/ScrollEffects/ScrollEffect";
import GridBackground from "@/components/ui/GridBackground";

/** Contact page client: demo form with optional Formspree configuration and contact cards. */
const ContactClient = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const activeRequest = useRef<AbortController | null>(null);
  const mounted = useRef(false);
  const { toast } = useToast();

  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
      activeRequest.current?.abort();
    };
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const formId = process.env.NEXT_PUBLIC_FORMSPREE_FORM_ID;
    if (!formId || !/^[a-zA-Z0-9]+$/.test(formId)) {
      toast({ title: "Demo only", description: "Your message was not sent or stored." });
      return;
    }
    // A ref closes the gap before React has rendered the disabled button.
    if (activeRequest.current) return;
    const controller = new AbortController();
    activeRequest.current = controller;
    const submitted = { ...formData };
    const timeout = window.setTimeout(() => controller.abort(), 15000);
    setIsSubmitting(true);

    try {
      const response = await fetch(`https://formspree.io/f/${formId}`, {
        method: "POST",
        signal: controller.signal,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...submitted,
          _replyto: submitted.email,
          _subject: `Nouvelle demande de ${submitted.name}: ${submitted.subject}`,
        }),
      });

      if (!mounted.current) return;
      if (controller.signal.aborted) throw new Error("Contact request timed out");
      if (response.ok) {
        toast({
          title: "Message envoyé avec succès.",
          description:
            "Merci de m'avoir contacté. Je traiterai votre demande et vous répondrai rapidement.",
          variant: "default",
        });
        // Do not erase edits made while the submitted snapshot was in flight.
        setFormData((current) =>
          (Object.keys(submitted) as Array<keyof typeof submitted>).every(
            (key) => current[key] === submitted[key],
          )
            ? { name: "", email: "", subject: "", message: "" }
            : current,
        );
      } else {
        throw new Error("Contact request failed");
      }
    } catch {
      if (!mounted.current) return;
      toast({
        title: "Échec de la transmission",
        description: controller.signal.aborted
          ? "Le délai est dépassé. Le message a peut-être été reçu ; vérifiez avant de réessayer."
          : "Une erreur est survenue lors de l'envoi du message. Veuillez vérifier les informations et réessayer.",
        variant: "destructive",
      });
    } finally {
      window.clearTimeout(timeout);
      if (activeRequest.current === controller) activeRequest.current = null;
      if (mounted.current) setIsSubmitting(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const contactInfo = [
    {
      icon: Mail,
      title: "Email Principal",
      value: "contact@arnobmahmud.com",
      link: "mailto:contact@arnobmahmud.com",
    },
    {
      icon: Phone,
      title: "Write Me (Whatsapp)",
      value: "+1234567890",
      link: "https://wa.me/+1234567890",
    },
    {
      icon: MapPin,
      title: "Location",
      value: "Moon, Mars",
      link: null,
    },
    {
      icon: Clock,
      title: "Available Hours",
      value: "Mon - Fri (10am - 5pm)",
      link: null,
    },
  ];

  return (
    <section className="py-20 bg-background min-h-screen relative overflow-hidden">
      {/* Grid Background - Default variant */}
      <GridBackground variant="default" withFade={true} />
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold text-text-primary mb-6">
            Initiate Contact
          </h1>
          <p className="text-text-secondary text-lg max-w-2xl mx-auto">
            Do you have a project requiring a robust backend architecture? A
            modern and powerful frontend? Let&apos;s discuss the technical
            specifications and build a reliable system together.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16">
          <Card className="bg-gradient-card border-border-light shadow-card">
            <CardHeader>
              <CardTitle className="text-2xl text-text-primary">
                Send a Direct Message
              </CardTitle>
              <p className="text-text-secondary">
                Fill out the fields below. All requests are prioritized, and a
                structured response is guaranteed.
              </p>
            </CardHeader>
            <CardContent>
              {/* A native GET submission would put the contact draft in the URL. */}
              <noscript>
                <style>{".contact-form-js-only { display: none !important; }"}</style>
                <p>JavaScript is required for this form. You can email <a href="mailto:contact@arnobmahmud.com">contact@arnobmahmud.com</a> instead.</p>
              </noscript>
              <AppearOnScroll>
                <form onSubmit={handleSubmit} className="contact-form-js-only space-y-6">
                  <div className="grid md:grid-cols-2 gap-4">
                    <label htmlFor="contact-name" className="sr-only">Full name</label>
                    <Input
                      id="contact-name"
                      name="name"
                      autoComplete="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Your Name/Company"
                      className="bg-input border-border-light"
                    />
                    <label htmlFor="contact-email" className="sr-only">Email</label>
                    <Input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="your@email.com"
                      className="bg-input border-border-light"
                    />
                  </div>
                  <label htmlFor="contact-subject" className="sr-only">Subject</label>
                  <Input
                    id="contact-subject"
                    name="subject"
                    required
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Project or Request Subject"
                    className="bg-input border-border-light"
                  />
                  <label htmlFor="contact-message" className="sr-only">Message</label>
                  <Textarea
                    id="contact-message"
                    name="message"
                    required
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Describe the scope of your project or request..."
                    rows={6}
                    className="bg-input border-border-light"
                  />
                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    size="lg"
                    className="w-full bg-gradient-primary hover:opacity-90 border-0 shadow-primary hover:shadow-glow transition-smooth"
                  >
                    {isSubmitting ? (
                      "Processing..."
                    ) : (
                      <>
                        <Send className="mr-2 w-5 h-5" />
                        Submit Message
                      </>
                    )}
                  </Button>
                </form>
              </AppearOnScroll>
            </CardContent>
          </Card>

          <div className="space-y-8">
            <div>
              <h2 className="text-3xl font-bold text-text-primary mb-6">
                Contact Protocols
              </h2>
              <p className="text-text-secondary text-lg mb-8">
                Direct contact is welcome. The standard response latency is 24
                hours, often less.
              </p>
            </div>
            <AppearOnScroll>
              <div className="space-y-6">
                {contactInfo.map((info, index) => (
                  <Card
                    key={index}
                    className="bg-gradient-card border-border-light shadow-card hover:shadow-glow transition-smooth group"
                  >
                    <CardContent className="p-6">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-gradient-primary rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform shadow-primary">
                          <info.icon className="w-6 h-6 text-primary-foreground" />
                        </div>
                        <div>
                          <h3 className="text-text-primary font-semibold mb-1">
                            {info.title}
                          </h3>
                          {info.link ? (
                            <a
                              href={info.link}
                              target={
                                info.link.startsWith("http")
                                  ? "_blank"
                                  : undefined
                              }
                              rel={
                                info.link.startsWith("http")
                                  ? "noopener noreferrer"
                                  : undefined
                              }
                              className="text-primary hover:text-primary-glow transition-smooth"
                            >
                              {info.value}
                            </a>
                          ) : (
                            <p className="text-text-secondary">{info.value}</p>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </AppearOnScroll>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactClient;
