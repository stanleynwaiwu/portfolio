// src/Contact.jsx
import { useRef } from "react";
import emailjs from "emailjs-com";
import { motion } from "framer-motion";

export default function Contact() {
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "service_7qzqdnb", // ⚠️ Replace with your EmailJS Service ID
        "template_1u42vy4", // ⚠️ Replace with your EmailJS Template ID
        form.current,
        "8LDMZDi4CBDpkNUbF" // ⚠️ Replace with your EmailJS Public Key
      )
      .then(
        () => {
          alert("✅ Message sent successfully!");
          e.target.reset();
        },
        (error) => {
          alert("❌ Failed to send message: " + error.text);
        }
      );
  };

  return (
    <motion.section
      id="contact"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="min-h-screen flex flex-col items-center justify-center px-6 py-16 bg-[#F9FAFB] text-gray-800"
    >
      <motion.h2
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="text-3xl md:text-4xl font-bold text-center text-[#0A192F] mb-8"
      >
        Let’s Connect
      </motion.h2>

      <p className="text-center text-gray-600 mb-10 max-w-xl">
        I’m open to new opportunities, collaborations, or friendly chats. Send a
        quick message below and I’ll respond shortly!
      </p>

      {/* Form */}
      <form
        ref={form}
        onSubmit={sendEmail}
        className="w-full max-w-md bg-white p-8 rounded-2xl shadow-md border border-gray-100"
      >
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-600 mb-1">
            Full Name
          </label>
          <input
            type="text"
            name="user_name"
            required
            className="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-teal-400 outline-none transition"
          />
        </div>

        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-600 mb-1">
            Email Address
          </label>
          <input
            type="email"
            name="user_email"
            required
            className="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-teal-400 outline-none transition"
          />
        </div>

        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-600 mb-1">
            Message
          </label>
          <textarea
            name="message"
            rows="5"
            required
            className="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-teal-400 outline-none transition resize-none"
          ></textarea>
        </div>

        <button
          type="submit"
          className="w-full bg-[#0A192F] py-3 rounded-lg text-white font-semibold hover:bg-[#112240] transition"
        >
          Send Message
        </button>
      </form>

      {/* Social Icons */}
      <div className="flex gap-6 mt-12 text-lg">
        <a
          href="https://linkedin.com/in/stanleynwaiwu"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-teal-500 transition"
        >
          🔗 LinkedIn
        </a>
        <a
          href="https://github.com/stanleynwaiwu"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-teal-500 transition"
        >
          💻 GitHub
        </a>
        <a
          href="mailto:stanley@email.com"
          className="hover:text-teal-500 transition"
        >
          📧 Email
        </a>
      </div>

      {/* Footer */}
      <footer className="mt-12 text-center text-gray-500 text-sm">
        © {new Date().getFullYear()} Stanley Nwaiwu. All rights reserved.
      </footer>
    </motion.section>
  );
}
