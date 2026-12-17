import { motion } from "framer-motion";
import {
  FiGithub,
  FiExternalLink,
  FiArrowUpRight,
  FiGlobe,
} from "react-icons/fi";

const projects = [
  {
    number: "01",
    title: "KnightHub",
    category: "FULL STACK DEVELOPMENT",
    description:
      "An interactive chess platform featuring real-time multiplayer gameplay, computer opponents, player profiles, matchmaking and rating-based competition.",
    technologies: [
      "Node.js",
      "Express.js",
      "MongoDB",
      "Socket.IO",
      "Chess.js",
    ],
    github:
      "https://github.com/learning-coding-shukla/knightHub",
    live: "https://knighthub.onrender.com/",
    featured: true,
    preview: "chess",
  },
  {
    number: "02",
    title: "TOTAL_SSB",
    category: "FRONTEND DEVELOPMENT",
    description:
      "A preparation platform designed for NDA and SSB aspirants, bringing psychological tests, practice resources and preparation tools together in one interface.",
    technologies: [
      "React",
      "Vite",
      "JavaScript",
      "Tailwind CSS",
      "Framer Motion",
    ],
    github:
      "https://github.com/learning-coding-shukla/total_ssb",
    live: "https://total-ssb.vercel.app/",
    featured: false,
    preview: "ssb",
  },
  {
    number: "03",
    title: "Calculator",
    category: "WEB DEVELOPMENT",
    description:
      "A responsive web-based calculator with an intuitive interface, interactive controls and essential mathematical operations.",
    technologies: [
      "HTML5",
      "CSS3",
      "JavaScript",
    ],
    github:
      "https://github.com/learning-coding-shukla/calculator",
    live: "https://calculator-navy-seven-73.vercel.app/",
    featured: false,
    preview: "calculator",
  },
];

function ProjectPreview({ type }) {
  // KnightHub Preview
  if (type === "chess") {
    return (
      <img
        src="/images/knighthub-preview.webp"
        alt="KnightHub multiplayer chess platform"
        loading="lazy"
        className="w-full aspect-[16/9] object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
      />
    );
  }

  // TOTAL_SSB Preview
  if (type === "ssb") {
    return (
      <div className="project-preview ssb-preview">
        <div className="preview-topbar">
          <span>
            TOTAL<span className="text-[#B6FF5C]">_SSB</span>
          </span>
          <span className="preview-status">PREPARATION PLATFORM</span>
        </div>

        <div className="ssb-content">
          <p className="text-[#B6FF5C] text-[10px] sm:text-xs tracking-widest">
            YOUR JOURNEY TO THE FORCES
          </p>

          <h3 className="text-xl sm:text-3xl md:text-4xl font-bold mt-3 sm:mt-4 leading-tight">
            ONE PLATFORM.
            <br />
            <span className="text-[#B6FF5C]">
              COMPLETE PREPARATION.
            </span>
          </h3>

          <div className="grid grid-cols-3 gap-2 sm:gap-3 mt-5 sm:mt-8">
            {["TAT", "WAT", "SRT", "PPDT", "GPE", "OLQs"].map((item) => (
              <div
                key={item}
                className="bg-white/[0.05] border border-white/10 rounded-lg p-2 sm:p-3 text-center"
              >
                <span className="text-[#B6FF5C] text-xs sm:text-sm font-semibold">
                  {item}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Calculator Preview
  return (
    <div className="project-preview calculator-preview">
      <div className="preview-topbar">
        <span>
          CALCULATOR<span className="text-[#B6FF5C]">.</span>
        </span>
        <span className="preview-status">INTERACTIVE WEB APP</span>
      </div>

      <div className="calculator-content">
        <div className="calculator-box">
          <div className="calculator-display">
            <span className="text-gray-500 text-xs">RESULT</span>
            <p className="text-white text-2xl sm:text-3xl font-bold mt-3">
              1,024
            </p>
          </div>

          <div className="grid grid-cols-4 gap-2 mt-4">
            {[
              "AC", "±", "%", "÷",
              "7", "8", "9", "×",
              "4", "5", "6", "−",
              "1", "2", "3", "+",
              "0", ".", "⌫", "=",
            ].map((item, i) => (
              <div
                key={i}
                className={`calculator-key ${
                  [3, 7, 11, 15, 19].includes(i)
                    ? "calculator-accent"
                    : ""
                }`}
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function Projects() {
  return (
    <section
      id="projects"
      className="relative px-5 sm:px-6 md:px-12 py-20 sm:py-24 md:py-36 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="flex items-center gap-3 mb-5">
            <span className="w-8 h-[2px] bg-[#B6FF5C]" />

            <span className="text-[#B6FF5C] text-[10px] sm:text-xs tracking-[0.3em]">
              SELECTED WORK
            </span>
          </div>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 sm:gap-6">

            <h2 className="text-[clamp(2.8rem,7vw,4.5rem)] leading-[1.05] font-bold tracking-tighter">
              Things I've
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#B6FF5C] to-[#6F9F36]">
                Built.
              </span>
            </h2>

            <p className="text-gray-400 text-sm sm:text-base max-w-sm leading-relaxed">
              A collection of projects where I turn ideas into
              functional digital experiences through code,
              creativity and continuous learning.
            </p>

          </div>
        </motion.div>

        {/* Projects */}
        <div className="mt-12 sm:mt-16 space-y-16 sm:space-y-20 lg:space-y-28">

          {projects.map((project, index) => (

            <motion.article
              key={project.number}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.7, delay: index * 0.1 }}
              className="group grid grid-cols-1 lg:grid-cols-2 gap-7 sm:gap-8 lg:gap-12 items-center"
            >

              {/* Project Preview */}
              <div
                className={`min-w-0 overflow-hidden rounded-2xl sm:rounded-3xl border border-white/10 ${
                  index % 2 !== 0 ? "lg:order-2" : ""
                }`}
              >
                <div className="relative overflow-hidden">
                  <ProjectPreview type={project.preview} />

                  <div className="absolute inset-0 bg-[#B6FF5C]/[0.03] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                </div>
              </div>

              {/* Project Information */}
              <div
                className={`min-w-0 ${
                  index % 2 !== 0 ? "lg:order-1" : ""
                }`}
              >

                <div className="flex flex-wrap items-center gap-3 sm:gap-4">

                  <span className="text-[#B6FF5C] text-xs sm:text-sm font-mono">
                    / {project.number}
                  </span>

                  <span className="h-px w-8 sm:w-10 bg-white/20" />

                  <span className="text-gray-500 text-[10px] sm:text-xs tracking-[0.12em]">
                    {project.category}
                  </span>

                </div>

                <h3 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mt-5 sm:mt-6 group-hover:text-[#B6FF5C] transition-colors duration-300">
                  {project.title}
                </h3>

                <p className="text-gray-400 text-sm sm:text-base leading-relaxed mt-4 sm:mt-6 max-w-lg">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mt-5 sm:mt-7">

                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="text-[11px] sm:text-xs text-gray-300 border border-white/10 bg-white/[0.03] px-3 py-2 rounded-full"
                    >
                      {tech}
                    </span>
                  ))}

                </div>

                {/* Project Links */}
                <div className="flex flex-wrap gap-3 sm:gap-4 mt-7 sm:mt-9">

                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${project.title} source code on GitHub`}
                    className="inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-3 min-h-11 rounded-full border border-white/20 text-white text-xs sm:text-sm hover:border-[#B6FF5C] hover:text-[#B6FF5C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B6FF5C] transition-all duration-300"
                  >
                    <FiGithub />
                    Source Code
                    <FiArrowUpRight />
                  </a>

                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Visit ${project.title} live demo`}
                      className="inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-3 min-h-11 rounded-full bg-[#B6FF5C] text-black text-xs sm:text-sm font-semibold hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B6FF5C] transition-all duration-300"
                    >
                      <FiGlobe />
                      Live Demo
                      <FiExternalLink />
                    </a>
                  )}

                </div>

              </div>

            </motion.article>

          ))}

        </div>

        {/* Bottom Message */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-16 sm:mt-24 text-center"
        >
          <p className="text-gray-500 text-[10px] sm:text-sm tracking-wider">
            MORE IDEAS. MORE PROJECTS. MORE TO BUILD.
          </p>

          <a
            href="https://github.com/learning-coding-shukla"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 mt-5 text-sm sm:text-base text-[#B6FF5C] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B6FF5C] transition-colors"
          >
            Explore my GitHub
            <FiArrowUpRight />
          </a>
        </motion.div>

      </div>
    </section>
  );
}

export default Projects;