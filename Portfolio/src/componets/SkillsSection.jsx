import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  SiJavascript,
  SiReact,
  SiNodedotjs,
  SiMongodb,
  SiHtml5,
  SiCss3,
  SiExpress,
  SiPostman,
  SiTestinglibrary,
  SiRedux,
  SiGit,
  SiGithub,
  SiGooglechrome,
  SiFigma,
  SiBootstrap,
} from "react-icons/si";

const categories = ["All", "Frontend", "Backend", "Tools"];

const skills = [
  {
    name: "JavaScript",
    type: "Frontend",
    description:
      "Expert in ES6+, closures, promises, and async programming for building interactive UIs.",
    icon: <SiJavascript className="text-yellow-400" size={30} />,
  },
  {
    name: "React.js",
    type: "Frontend",
    description:
      "Built scalable frontends using React, Hooks, Redux Toolkit, Context API, and optimized rendering.",
    icon: <SiReact className="text-blue-400" size={30} />,
  },
  {
    name: "Node.js",
    type: "Backend",
    description:
      "Experienced in building scalable APIs and backend services using Node.js and Express.js.",
    icon: <SiNodedotjs className="text-green-500" size={30} />,
  },
  {
    name: "MongoDB",
    type: "Backend",
    description:
      "Handled NoSQL operations like aggregation, indexing, and schema design with Mongoose.",
    icon: <SiMongodb className="text-green-600" size={30} />,
  },
  {
    name: "Redux",
    type: "Frontend",
    description:
      "Managed global state with Redux Toolkit, Context API, and implemented middleware for side effects.",
    icon: <SiRedux className="text-blue-400" size={30} />, // Placeholder
  },
  {
    name: "HTML & CSS",
    type: "Frontend",
    description:
      "Crafted responsive UIs with HTML5, TailwindCSS, SCSS, and utility-first design approach.",
    icon: (
      <div className="flex gap-2">
        <SiHtml5 className="text-orange-600" size={26} />
        <SiCss3 className="text-blue-600" size={26} />
      </div>
    ),
  },
  {
    name: "Express.js",
    type: "Backend",
    description:
      "Developed modular REST APIs and handled middleware logic, validation, and security.",
    icon: <SiExpress className="text-white" size={30} />,
  },
  {
    name: "RESTful APIs",
    type: "Backend",
    description:
      "Integrated REST APIs using Axios/Postman, designed endpoints for user and admin flows.",
    icon: <SiPostman className="text-orange-500" size={30} />,
  },
  {
    name: "Testing & Debugging",
    type: "Tools",
    description:
      "Used dev tools, console debugging, Postman, and basic unit testing for reliability.",
    icon: <SiTestinglibrary className="text-red-400" size={30} />,
  },
  {
    name: "Bootstrap",
    type: "Frontend",
    description:
      "Utilized Bootstrap for rapid UI development, ensuring responsive and mobile-first designs.",
    icon: <SiBootstrap className="text-purple-600" size={30} />, // Placeholder, replace with actual Bootstrap icon if available
  },
  {
    name: "Git",
    type: "Tools",
    description:
      "Version control system used for tracking code changes and collaboration.",
    icon: <SiGit className="text-orange-500" size={30} />,
  },
  {
    name: "GitHub",
    type: "Tools",
    description:
      "Source code hosting platform for version control, CI/CD, and collaboration.",
    icon: <SiGithub className="text-black dark:text-white" size={30} />,
  },

  {
    name: "Chrome DevTools",
    type: "Tools",
    description:
      "Debugging and performance tuning toolset built into Google Chrome.",
    icon: <SiGooglechrome className="text-yellow-500" size={30} />,
  },
  {
    name: "Figma",
    type: "Tools",
    description:
      "UI/UX design tool for creating wireframes, prototypes, and collaborating on visuals.",
    icon: <SiFigma className="text-pink-500" size={30} />,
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

const SkillsSection = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredSkills =
    selectedCategory === "All"
      ? skills
      : skills.filter((skill) => skill.type === selectedCategory);

  return (
    <section id="skills" className="py-24 px-4 bg-background">
      <div className="container mx-auto max-w-6xl">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-3xl md:text-4xl font-bold text-center mb-10"
        >
          My <span className="text-primary">Skills</span>
        </motion.h2>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-5 py-2 rounded-full border font-medium transition-colors duration-300 ${
                selectedCategory === category
                  ? "bg-primary text-white border-primary"
                  : "text-primary border-primary hover:bg-primary hover:text-white"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Skill Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredSkills.map((skill, index) => (
            <motion.div
              key={index}
              className="gradient-border p-6 card-hover bg-card rounded-md shadow-md"
              custom={index}
              variants={fadeIn}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <div className="flex items-center gap-4 mb-3">
                {skill.icon}
                <div>
                  <h3 className="text-lg font-semibold text-foreground">
                    {skill.name}
                  </h3>
                  <p className="text-sm text-muted-foreground">{skill.type}</p>
                </div>
              </div>
              <p className="text-sm text-foreground/80 leading-relaxed">
                {skill.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
