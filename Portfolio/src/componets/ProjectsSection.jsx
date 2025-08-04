import React from "react";
import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

const projects = [
  {
    title: "Travel Booking App",
    description:
      "A full-stack travel booking platform with user/admin roles, package management, and real-time pricing customization.",
    tech: ["React", "Node.js", "MongoDB", "JWT", "Tailwind"],
    image: "/projects/travel-booking.png", // Replace with your image path
    github: "https://github.com/yourusername/travel-app",
    demo: "https://travel-app-demo.vercel.app",
  },
  {
    title: "Mental Health Journal",
    description:
      "A minimalist journaling app with daily prompts, mood tracking, and offline support for mental wellness.",
    tech: ["Next.js", "TypeScript", "IndexedDB", "Framer Motion"],
    image: "/projects/journal.png",
    github: "https://github.com/yourusername/journal-app",
    demo: "https://journal-demo.vercel.app",
  },
  {
    title: "Optical Shop Platform",
    description:
      "Multi-vendor system for optical stores to list products, manage orders, and track appointments.",
    tech: ["MERN Stack", "Redux Toolkit", "Cloudinary", "Stripe"],
    image: "/projects/optical-shop.png",
    github: "https://github.com/yourusername/optical-platform",
    demo: "https://optical-platform.vercel.app",
  },
];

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

const ProjectSection = () => {
  return (
    <section id="projects" className="py-24 px-4 bg-background">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10"
        >
          <h2 className="text-3xl md:text-4xl font-bold">
            My <span className="text-primary">Projects</span>
          </h2>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto text-sm md:text-base">
            Here are some of the real-world projects I’ve built using the MERN
            stack and modern tools. Each project showcases my skills in
            frontend, backend, and responsive design.
          </p>
        </motion.div>

        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              className="bg-card rounded-xl shadow-lg overflow-hidden border border-border cursor-pointer"
              variants={fadeIn}
              initial="hidden"
              whileInView="visible"
              whileHover={{
                scale: 1.03,
                boxShadow: "0 10px 20px rgba(0, 0, 0, 0.15)",
              }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              viewport={{ once: true }}
              custom={index}
            >
              {/* Project Image */}
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-48 object-cover"
              />

              <div className="p-6">
                <h3 className="text-xl font-semibold text-foreground mb-2">
                  {project.title}
                </h3>
                <p className="text-sm text-muted-foreground mb-4">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((tech, i) => (
                    <span
                      key={i}
                      className="text-xs bg-muted px-2 py-1 rounded-full text-foreground"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex gap-4">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-primary hover:underline flex items-center gap-1"
                  >
                    <FaGithub /> Code
                  </a>
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-primary hover:underline flex items-center gap-1"
                  >
                    <FaExternalLinkAlt /> Live
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        <motion.a
          href="https://github.com/your-github-username"
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="inline-block mt-6 px-6 py-2 rounded-full bg-primary text-white font-medium transition-transform shadow-md hover:shadow-lg"
        >
          🌐 Check My GitHub
        </motion.a>
      </div>
    </section>
  );
};

export default ProjectSection;
