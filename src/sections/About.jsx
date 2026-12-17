import { motion } from "framer-motion";
import {
  FiCode,
  FiBookOpen,
  FiLayers,
  FiTarget,
  FiArrowUpRight,
} from "react-icons/fi";

const interests = [
  {
    icon: <FiCode />,
    title: "Development",
    description: "Building modern and scalable web applications.",
  },
  {
    icon: <FiLayers />,
    title: "Problem Solving",
    description: "Breaking complex problems into simpler solutions.",
  },
  {
    icon: <FiBookOpen />,
    title: "Continuous Learning",
    description: "Exploring technologies and improving my skills.",
  },
  {
    icon: <FiTarget />,
    title: "Data & Logic",
    description: "Exploring Data Analytics and analytical thinking.",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 25,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
  },
};

function About() {
  return (
    <section
      id="about"
      className="relative px-5 sm:px-6 md:px-12 py-20 sm:py-24 md:py-36 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="mb-12 sm:mb-16"
        >
          <div className="flex items-center gap-3 mb-5">
            <span className="w-8 h-[2px] bg-[#B6FF5C]" />

            <span className="text-[#B6FF5C] text-[10px] sm:text-xs tracking-[0.25em] sm:tracking-[0.3em]">
              GET TO KNOW ME
            </span>
          </div>

          <h2 className="text-[clamp(2.8rem,8vw,5rem)] md:text-7xl font-bold tracking-tighter leading-[1.05]">
            Beyond The
            <br />

            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#B6FF5C] to-[#6F9F36]">
              Code.
            </span>
          </h2>
        </motion.div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-5 sm:gap-8">

          {/* Introduction */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-3 min-w-0"
          >
            <div className="h-full p-6 sm:p-8 md:p-10 rounded-3xl border border-white/10 bg-white/[0.02] hover:border-[#B6FF5C]/30 transition-colors duration-500">

              <span className="text-gray-500 text-[10px] sm:text-xs tracking-[0.2em]">
                01 / INTRODUCTION
              </span>

              <h3 className="text-xl sm:text-2xl md:text-3xl font-semibold mt-7 sm:mt-8 leading-snug">
                I'm a developer who believes in{" "}
                <span className="text-[#B6FF5C]">
                  learning by building.
                </span>
              </h3>

              <div className="mt-6 sm:mt-7 space-y-4 sm:space-y-5 text-gray-400 leading-relaxed text-sm sm:text-base md:text-lg">

                <p>
                  I'm Divyanshu Shukla, a Computer Science and Engineering
                  student at Hemvati Nandan Bahuguna Garhwal University.
                </p>

                <p>
                  My journey into technology is driven by curiosity and
                  a desire to understand how things work. I enjoy turning
                  ideas into practical applications and exploring the
                  technologies behind them.
                </p>

                <p>
                  Currently, I'm focused on Full Stack Web Development,
                  strengthening my programming fundamentals, and exploring
                  Data Analytics. I believe consistent learning and
                  practical implementation are the keys to becoming a
                  better developer.
                </p>

              </div>

              <div className="mt-8 sm:mt-10 flex flex-wrap items-center gap-3 text-[#B6FF5C] text-[10px] sm:text-sm font-medium tracking-wide">
                <span className="w-2 h-2 rounded-full bg-[#B6FF5C] shrink-0" />
                ALWAYS LEARNING. ALWAYS BUILDING.
              </div>

            </div>
          </motion.div>

          {/* Education Card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-2 min-w-0"
          >
            <div className="h-full p-6 sm:p-8 rounded-3xl border border-white/10 bg-[#111510] relative overflow-hidden">

              <div className="absolute -right-16 -top-16 w-48 h-48 rounded-full bg-[#B6FF5C]/10 blur-[80px]" />

              <div className="relative z-10">

                <span className="text-gray-500 text-[10px] sm:text-xs tracking-[0.2em]">
                  02 / EDUCATION
                </span>

                <div className="mt-8 sm:mt-10 w-14 h-14 rounded-2xl bg-[#B6FF5C]/10 flex items-center justify-center text-[#B6FF5C] text-2xl">
                  <FiBookOpen />
                </div>

                <p className="text-[#B6FF5C] text-sm mt-7 sm:mt-8">
                  2025 — 2029
                </p>

                <h3 className="text-xl sm:text-2xl font-bold mt-3 leading-snug">
                  Bachelor of Technology
                </h3>

                <p className="text-gray-400 text-sm sm:text-base mt-2">
                  Computer Science & Engineering
                </p>

                <div className="w-full h-px bg-white/10 my-6 sm:my-7" />

                <p className="text-white font-medium">
                  HNBGU
                </p>

                <p className="text-gray-500 text-sm mt-2 leading-relaxed">
                  Hemvati Nandan Bahuguna Garhwal University
                </p>

              </div>
            </div>
          </motion.div>

        </div>

        {/* Interests */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="mt-5 sm:mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
        >

          {interests.map((interest, index) => (
            <motion.div
              key={interest.title}
              variants={itemVariants}
              whileHover={{ y: -7 }}
              className="group p-6 sm:p-7 rounded-2xl border border-white/10 bg-white/[0.02] hover:bg-[#B6FF5C]/[0.04] hover:border-[#B6FF5C]/30 transition-colors duration-300"
            >
              <div className="text-2xl text-[#B6FF5C] mb-5 sm:mb-6 group-hover:scale-110 transition-transform duration-300 origin-left">
                {interest.icon}
              </div>

              <span className="text-xs text-gray-600">
                0{index + 1}
              </span>

              <h3 className="text-lg font-semibold mt-3">
                {interest.title}
              </h3>

              <p className="text-gray-500 text-sm leading-relaxed mt-3">
                {interest.description}
              </p>

              <FiArrowUpRight className="text-gray-600 mt-6 group-hover:text-[#B6FF5C] transition-colors" />
            </motion.div>
          ))}

        </motion.div>

      </div>
    </section>
  );
}

export default About;