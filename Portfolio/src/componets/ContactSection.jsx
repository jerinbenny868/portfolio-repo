import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  Instagram,
  Linkedin,
  Facebook,
  Twitter,
} from "lucide-react";

const fadeIn = {
  hidden: { opacity: 0, y: 30 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.1,
      duration: 0.6,
      ease: "easeOut",
    },
  }),
};

const GetInTouch = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Message sent ✅");
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <section id="get-in-touch" className="py-24 px-4 bg-background">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10"
        >
          <h2 className="text-3xl md:text-4xl font-bold">
            Get in <span className="text-primary">Touch</span>
          </h2>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto text-sm md:text-base">
            I'm always open to discussing projects or collaborations. Let's
            connect!
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
          {/* Left Side */}
          <motion.div
            variants={fadeIn}
            initial="hidden"
            whileInView="visible"
            custom={0}
            viewport={{ once: true }}
            className="space-y-6 text-foreground/80"
          >
            <div className="flex items-center gap-4">
              <Mail className="text-primary" />
              <span>jerinbenny2610@gmail.com</span>
            </div>
            <div className="flex items-center gap-4">
              <Phone className="text-primary" />
              <span>+91 99999 99999</span>
            </div>
            <div className="flex items-center gap-4">
              <MapPin className="text-primary" />
              <span>Kochi, India</span>
            </div>

            {/* Social Links */}
            <div className="mt-8">
              <h3 className="text-lg font-semibold text-foreground mb-3">
                Connect with us
              </h3>
              <div className="flex gap-6 text-primary text-xl">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Instagram className="hover:text-pink-500 transition" />
                </a>
                <a
                  href="https://linkedin.com/in/jerinbenny"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Linkedin className="hover:text-blue-500 transition" />
                </a>
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Facebook className="hover:text-blue-700 transition" />
                </a>
                <a
                  href="https://twitter.com"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Twitter className="hover:text-sky-500 transition" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right: Contact Form */}
          <motion.form
            onSubmit={handleSubmit}
            className="bg-card p-8 rounded-md shadow-md grid gap-6"
            variants={fadeIn}
            initial="hidden"
            whileInView="visible"
            custom={1}
            viewport={{ once: true }}
          >
            <div>
              <label className="block mb-2 text-sm text-foreground font-medium">
                Name
              </label>
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 rounded-md border border-border bg-background text-foreground outline-none focus:ring-2 focus:ring-primary"
                placeholder="Your name"
              />
            </div>

            <div>
              <label className="block mb-2 text-sm text-foreground font-medium">
                Email
              </label>
              <input
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 rounded-md border border-border bg-background text-foreground outline-none focus:ring-2 focus:ring-primary"
                placeholder="you@example.com"
              />
            </div>

            <div>
              <label className="block mb-2 text-sm text-foreground font-medium">
                Message
              </label>
              <textarea
                name="message"
                rows="5"
                value={form.message}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 rounded-md border border-border bg-background text-foreground outline-none focus:ring-2 focus:ring-primary"
                placeholder="Write your message..."
              />
            </div>

            <motion.button
              type="submit"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="mt-2 px-6 py-2 rounded-full bg-primary text-white font-medium shadow-md hover:shadow-lg transition-transform"
            >
              📤 Send Message
            </motion.button>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default GetInTouch;
