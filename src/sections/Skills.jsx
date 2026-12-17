import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiCode,
  FiMonitor,
  FiServer,
  FiTool,
  FiArrowUpRight,
} from "react-icons/fi";

const categories = [
  {
    id: "programming",
    title: "Programming",
    icon: <FiCode />,
    description: "Languages and problem-solving fundamentals.",
    skills: [
      { name: "Java", level: "Working with" },
      { name: "C", level: "Working with" },
      { name: "JavaScript", level: "Working with" },
      { name: "Python", level: "Working with" },
    ],
  },
  {
    id: "frontend",
    title: "Frontend",
    icon: <FiMonitor />,
    description: "Building responsive and interactive interfaces.",
    skills: [
      { name: "HTML5", level: "Working with" },
      { name: "CSS3", level: "Working with" },
      { name: "React", level: "Developing" },
      { name: "Tailwind CSS", level: "Learning" },
    ],
  },
  {
    id: "backend",
    title: "Backend",
    icon: <FiServer />,
    description: "Exploring server-side development and databases.",
    skills: [
      { name: "Node.js", level: "Developing" },
      { name: "Express.js", level: "Developing" },
      { name: "MongoDB", level: "Developing" },
      { name: "REST APIs", level: "Learning" },
    ],
  },
  {
    id: "tools",
    title: "Tools & Workflow",
    icon: <FiTool />,
    description: "Tools that support my development workflow.",
    skills: [
      { name: "Git", level: "Working with" },
      { name: "GitHub", level: "Working with" },
      { name: "VS Code", level: "Working with" },
      { name: "Docker", level: "Learning" },
    ],
  },
];

function Skills() {
  const [activeCategory, setActiveCategory] = useState("programming");

  const activeData = categories.find(
    (category) => category.id === activeCategory
  );

  return (
    <section
      id="skills"
      className="relative overflow-hidden px-5 sm:px-6 md:px-12 py-20 sm:py-24 md:py-36"
    >
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="flex items-center gap-3 mb-5">
            <span className="w-8 h-[2px] bg-[#B6FF5C]" />

            <span className="text-[#B6FF5C] text-[10px] sm:text-xs tracking-[0.3em]">
              MY TECH STACK
            </span>
          </div>

          <h2 className="text-[clamp(2.5rem,7vw,4.5rem)] leading-[1.05] font-bold tracking-tighter">
            Skills &
            <br />

            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#B6FF5C] to-[#6F9F36]">
              Technologies.
            </span>
          </h2>

          <p className="text-gray-400 max-w-xl mt-6 sm:mt-7 text-sm sm:text-base md:text-lg leading-relaxed">
            Technologies I use, explore and continuously improve
            through practical projects and consistent learning.
          </p>
        </motion.div>

        {/* Main Skills Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 mt-12 sm:mt-16">

          {/* Category Navigation */}
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3"
          >
            {categories.map((category, index) => {
              const isActive = activeCategory === category.id;

              return (
                <button
                  key={category.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveCategory(category.id)}
                  className={`w-full min-w-0 text-left p-4 sm:p-5 rounded-2xl border transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B6FF5C] focus-visible:ring-offset-2 focus-visible:ring-offset-[#080A08] ${
                    isActive
                      ? "bg-[#B6FF5C]/[0.07] border-[#B6FF5C]/40"
                      : "bg-white/[0.02] border-white/10 hover:border-white/30"
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3 sm:gap-4 min-w-0">

                      <div
                        className={`text-xl sm:text-2xl shrink-0 ${
                          isActive ? "text-[#B6FF5C]" : "text-gray-500"
                        }`}
                      >
                        {category.icon}
                      </div>

                      <div className="min-w-0">
                        <p className="text-[10px] sm:text-xs text-gray-600 mb-1">
                          0{index + 1}
                        </p>

                        <h3 className="text-white text-sm sm:text-base font-semibold">
                          {category.title}
                        </h3>
                      </div>
                    </div>

                    <FiArrowUpRight
                      className={`shrink-0 transition-all duration-300 ${
                        isActive
                          ? "text-[#B6FF5C] rotate-45"
                          : "text-gray-600"
                      }`}
                    />
                  </div>
                </button>
              );
            })}
          </motion.div>

          {/* Skills Display */}
          <div className="lg:col-span-8 min-h-[360px] sm:min-h-[380px]">

            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
                className="h-full rounded-2xl sm:rounded-3xl border border-white/10 bg-white/[0.02] p-5 sm:p-7 md:p-10"
              >

                {/* Category Header */}
                <div className="flex items-start justify-between gap-3 sm:gap-4 mb-8 sm:mb-10">

                  <div className="min-w-0">
                    <p className="text-[#B6FF5C] text-[10px] sm:text-xs tracking-[0.2em]">
                      SELECTED CATEGORY
                    </p>

                    <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold mt-3">
                      {activeData.title}
                    </h3>

                    <p className="text-gray-500 mt-3 text-xs sm:text-sm leading-relaxed">
                      {activeData.description}
                    </p>
                  </div>

                  <div className="text-2xl sm:text-3xl text-[#B6FF5C] shrink-0">
                    {activeData.icon}
                  </div>
                </div>

                {/* Technology Cards */}
                <div className="grid grid-cols-1 min-[420px]:grid-cols-2 gap-3 sm:gap-4">

                  {activeData.skills.map((skill, index) => (
                    <motion.div
                      key={skill.name}
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{
                        duration: 0.35,
                        delay: index * 0.08,
                      }}
                      whileHover={{ y: -5 }}
                      className="group min-w-0 p-4 sm:p-5 rounded-xl sm:rounded-2xl border border-white/10 bg-[#0D0F0D] hover:border-[#B6FF5C]/40 transition-colors"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <h4 className="text-white text-sm sm:text-base font-semibold">
                          {skill.name}
                        </h4>

                        <FiArrowUpRight className="shrink-0 text-gray-600 group-hover:text-[#B6FF5C] transition-colors" />
                      </div>

                      <div className="flex items-center gap-2 mt-4 sm:mt-5">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#B6FF5C] shrink-0" />

                        <span className="text-[11px] sm:text-xs text-gray-500">
                          {skill.level}
                        </span>
                      </div>
                    </motion.div>
                  ))}

                </div>

                {/* Bottom Label */}
                <div className="flex flex-col min-[420px]:flex-row min-[420px]:items-center justify-between gap-3 mt-8 sm:mt-10 pt-5 sm:pt-6 border-t border-white/10">

                  <span className="text-[10px] sm:text-xs text-gray-600 tracking-wider">
                    CONTINUOUS IMPROVEMENT
                  </span>

                  <span className="text-[10px] sm:text-xs text-[#B6FF5C]">
                    {activeData.skills.length} TECHNOLOGIES
                  </span>

                </div>

              </motion.div>
            </AnimatePresence>

          </div>

        </div>
      </div>
    </section>
  );
}

export default Skills;