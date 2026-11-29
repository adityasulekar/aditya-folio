"use client";

import { useState, FormEvent } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Mail, Phone, MapPin, Download, Send } from "lucide-react";
import { SiGithub } from "react-icons/si";
import { FaLinkedin } from "react-icons/fa6";
import { personalInfo } from "@/data/personal";
import {
  FadeInUp,
  SectionHeader,
  StaggerContainer,
  StaggerItem,
} from "./animations/MotionPrimitives";
import { SpiderWebSvg } from "./animations/SpiderWebDecor";

export function Contact() {
  const prefersReduced = useReducedMotion();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${name.trim() || "Visitor"}`
    );
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\n\nMessage:\n${message.trim()}`
    );
    window.location.href = `mailto:${personalInfo.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      className="relative w-full bg-gray-50 text-gray-900 py-16 md:py-20 px-6 md:px-16 lg:px-24 flex flex-col items-center justify-center overflow-hidden border-t border-gray-100"
    >
      <SpiderWebSvg className="absolute -left-24 -bottom-24 w-[420px] h-[420px] md:w-[600px] md:h-[600px] text-gray-900 opacity-[0.04] pointer-events-none" />

      <SectionHeader
        eyebrow="Get In Touch"
        title="CONTACT."
        showSpiderIcon={true}
      />

      <div className="max-w-3xl w-full mx-auto relative z-10 space-y-6">
        {/* Direct Contact Details & Socials */}
        <StaggerContainer
          className="grid grid-cols-1 sm:grid-cols-3 gap-3"
          staggerDelay={0.07}
        >
          <StaggerItem>
            <motion.a
              href={`mailto:${personalInfo.email}`}
              whileHover={prefersReduced ? undefined : { y: -3 }}
              className="flex items-center gap-3 bg-white border border-gray-200/80 rounded-xl p-4 shadow-sm hover:border-[#a31515]/40 hover:shadow transition-all"
            >
              <Mail className="w-4 h-4 text-[#a31515] shrink-0" />
              <div className="min-w-0">
                <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
                  Email
                </p>
                <p className="text-xs font-bold text-gray-900 truncate">
                  {personalInfo.email}
                </p>
              </div>
            </motion.a>
          </StaggerItem>

          <StaggerItem>
            <motion.a
              href={personalInfo.phoneHref}
              whileHover={prefersReduced ? undefined : { y: -3 }}
              className="flex items-center gap-3 bg-white border border-gray-200/80 rounded-xl p-4 shadow-sm hover:border-[#a31515]/40 hover:shadow transition-all"
            >
              <Phone className="w-4 h-4 text-[#a31515] shrink-0" />
              <div className="min-w-0">
                <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
                  Phone
                </p>
                <p className="text-xs font-bold text-gray-900 truncate">
                  {personalInfo.phone}
                </p>
              </div>
            </motion.a>
          </StaggerItem>

          <StaggerItem>
            <motion.div
              whileHover={prefersReduced ? undefined : { y: -3 }}
              className="flex items-center gap-3 bg-white border border-gray-200/80 rounded-xl p-4 shadow-sm"
            >
              <MapPin className="w-4 h-4 text-[#a31515] shrink-0" />
              <div className="min-w-0">
                <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
                  Location
                </p>
                <p className="text-xs font-bold text-gray-900 truncate">
                  {personalInfo.location}
                </p>
              </div>
            </motion.div>
          </StaggerItem>
        </StaggerContainer>

        {/* Form Card matching reference */}
        <FadeInUp delay={0.1}>
          <form
            onSubmit={handleSubmit}
            className="bg-white border border-gray-200/80 rounded-2xl p-6 sm:p-8 shadow-sm space-y-5"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-[11px] font-bold uppercase tracking-wider text-gray-600 mb-2"
                >
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Aditya Sulekar"
                  className="w-full rounded-xl border border-gray-200 bg-gray-50/60 px-4 py-3 text-sm text-gray-900 placeholder:text-gray-400 focus:border-[#a31515] focus:bg-white focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-[11px] font-bold uppercase tracking-wider text-gray-600 mb-2"
                >
                  Your Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-gray-200 bg-gray-50/60 px-4 py-3 text-sm text-gray-900 placeholder:text-gray-400 focus:border-[#a31515] focus:bg-white focus:outline-none transition-colors"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block text-[11px] font-bold uppercase tracking-wider text-gray-600 mb-2"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Let's build something amazing together..."
                className="w-full rounded-xl border border-gray-200 bg-gray-50/60 px-4 py-3 text-sm text-gray-900 placeholder:text-gray-400 focus:border-[#a31515] focus:bg-white focus:outline-none transition-colors resize-none"
              />
            </div>

            <motion.button
              type="submit"
              whileHover={prefersReduced ? undefined : { scale: 1.01 }}
              whileTap={prefersReduced ? undefined : { scale: 0.985 }}
              className="w-full inline-flex items-center justify-center gap-2 bg-[#a31515] hover:bg-[#7a0f0f] text-white py-3.5 rounded-xl font-bold uppercase text-xs tracking-widest transition-all duration-300 shadow-[0_4px_15px_rgba(163,21,21,0.3)] hover:shadow-[0_6px_20px_rgba(163,21,21,0.5)] cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
              Send Message
            </motion.button>

            {submitted && (
              <p className="text-xs text-center font-semibold text-gray-600">
                Opening your email client to send the message to{" "}
                <span className="text-[#a31515]">{personalInfo.email}</span>.
              </p>
            )}

            {/* Social & Resume Action Row */}
            <div className="pt-4 border-t border-gray-100 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub Profile"
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-gray-200 bg-gray-50 text-xs font-bold text-gray-700 hover:border-gray-900 hover:text-gray-950 transition-colors"
                >
                  <SiGithub className="w-3.5 h-3.5" />
                  GitHub
                </a>
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Profile"
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-gray-200 bg-gray-50 text-xs font-bold text-gray-700 hover:border-[#0a66c2] hover:text-[#0a66c2] transition-colors"
                >
                  <FaLinkedin className="w-3.5 h-3.5" />
                  LinkedIn
                </a>
              </div>

              <a
                href={personalInfo.resumePath}
                download={personalInfo.resumeFilename}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-gray-900 hover:bg-black text-white text-xs font-bold uppercase tracking-wider transition-colors"
              >
                <Download className="w-3.5 h-3.5" />
                Download Resume
              </a>
            </div>
          </form>
        </FadeInUp>
      </div>
    </section>
  );
}
