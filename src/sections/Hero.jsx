import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiArrowUpRight,
  FiGithub,
  FiLinkedin,
  FiDownload,
  FiCode,
} from "react-icons/fi";

const roles = [
  "Full Stack Developer",
  "Learner and Problem Solver",
  "Enthusiastic Software Engineer",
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
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" },
  },
};

function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 2500);

    return () => clearInterval(interval);
  }, []);

  const handleMouseMove = (e) => {
    if (window.matchMedia("(hover: none)").matches) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    e.currentTarget.style.setProperty("--mouse-x", `${x}px`);
    e.currentTarget.style.setProperty("--mouse-y", `${y}px`);
  };

  return (
    <section
      id="home"
      onMouseMove={handleMouseMove}
      className="hero-section relative min-h-screen flex items-center overflow-hidden px-5 sm:px-6 md:px-12 pt-28 sm:pt-32 pb-16 md:pb-20"
    >
      {/* Background Grid */}
      <div className="hero-grid absolute inset-0 pointer-events-none" />

      {/* Mouse Following Spotlight */}
      <div className="hero-spotlight absolute inset-0 pointer-events-none" />

      <div className="max-w-7xl w-full mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-6 items-center">

        {/* LEFT CONTENT */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="relative z-20 min-w-0"
        >
          {/* Availability */}
          <motion.div
            variants={itemVariants}
            className="flex items-center gap-3 mb-7 md:mb-8"
          >
            <span className="relative flex h-3 w-3 shrink-0">
              <span className="absolute inline-flex h-full w-full rounded-full bg-[#B6FF5C] animate-ping opacity-75" />
              <span className="relative inline-flex h-3 w-3 rounded-full bg-[#B6FF5C]" />
            </span>

            <span className="text-[10px] sm:text-xs md:text-sm tracking-[0.15em] sm:tracking-[0.2em] text-gray-400">
              OPEN TO OPPORTUNITIES
            </span>
          </motion.div>

          {/* Name */}
          <motion.div variants={itemVariants}>
            <p className="text-gray-400 text-base sm:text-lg mb-3">
              Hello, I'm
            </p>

            <h1 className="text-[clamp(3rem,10vw,7.5rem)] font-bold leading-[0.88] tracking-[-0.07em]">
              DIVYANSHU
              <br />

              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#B6FF5C] via-[#A1E94A] to-[#6F9F36]">
                SHUKLA
              </span>
              <span className="text-white">.</span>
            </h1>
          </motion.div>

          {/* Animated Role */}
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap items-center gap-2 mt-7 sm:mt-8 text-lg sm:text-xl md:text-2xl font-medium"
          >
            <span className="text-gray-300 shrink-0">I'm a</span>

            <span className="text-[#B6FF5C]">
              <AnimatePresence mode="wait">
                <motion.span
                  key={roleIndex}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.35 }}
                  className="inline-block"
                >
                  {roles[roleIndex]}
                </motion.span>
              </AnimatePresence>
            </span>
          </motion.div>

          {/* Description */}
          <motion.p
            variants={itemVariants}
            className="text-gray-400 leading-relaxed mt-5 max-w-xl text-sm sm:text-base md:text-lg"
          >
            I build modern web experiences, solve challenging problems,
            and transform ideas into functional digital products.
            Currently pursuing B.Tech in Computer Science and Engineering.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col xs:flex-row sm:flex-row gap-3 sm:gap-4 mt-8 sm:mt-9 max-w-md"
          >
            <a
              href="#projects"
              className="group flex items-center justify-center gap-3 bg-[#B6FF5C] text-black px-6 sm:px-7 py-3.5 sm:py-4 rounded-full font-semibold text-sm sm:text-base hover:bg-white transition-all duration-300"
            >
              Explore My Work

              <FiArrowUpRight
                size={20}
                className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
              />
            </a>

            <a
              href="/Divyanshu_Shukla_CV.pdf"
              download="Divyanshu_Shukla_CV.pdf"
              className="flex items-center justify-center gap-3 border border-white/20 text-white px-6 sm:px-7 py-3.5 sm:py-4 rounded-full text-sm sm:text-base hover:border-[#B6FF5C] hover:text-[#B6FF5C] transition-all duration-300"
            >
              Download CV
              <FiDownload />
            </a>
          </motion.div>

          {/* Social Links */}
          <motion.div
            variants={itemVariants}
            className="flex items-center gap-6 mt-10 sm:mt-12"
          >
            <a
              href="https://github.com/learning-coding-shukla"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="text-gray-400 hover:text-[#B6FF5C] transition-colors"
            >
              <FiGithub size={23} />
            </a>

            <a
              href="https://www.linkedin.com/in/divyanshu-shukla-8b102b382/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="text-gray-400 hover:text-[#B6FF5C] transition-colors"
            >
              <FiLinkedin size={23} />
            </a>

            <span className="w-16 h-px bg-white/20" />

            <span className="text-xs tracking-[0.2em] text-gray-500">
              INDIA
            </span>
          </motion.div>
        </motion.div>

        {/* RIGHT VISUAL */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="relative flex items-center justify-center min-h-[280px] sm:min-h-[380px] md:min-h-[500px] mt-4 lg:mt-0"
        >
          <div className="orb-scene relative w-full max-w-[480px] aspect-square">

            {/* Outer Circle */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{
                duration: 35,
                repeat: Infinity,
                ease: "linear",
              }}
              className="absolute inset-[5%] rounded-full border border-[#B6FF5C]/20"
            />

            {/* Second Circle */}
            <motion.div
              animate={{ rotate: -360 }}
              transition={{
                duration: 45,
                repeat: Infinity,
                ease: "linear",
              }}
              className="absolute inset-[14%] rounded-full border border-dashed border-white/20"
            />

            {/* Floating Orb */}
            <motion.div
              animate={{
                y: [-12, 12, -12],
                rotate: [0, 5, 0, -5, 0],
              }}
              transition={{
                duration: 7,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute inset-0 flex items-center justify-center"
            >
              <div className="orb-core relative w-[58%] aspect-square rounded-full flex items-center justify-center">

                <div className="absolute inset-0 rounded-full border border-[#B6FF5C]/30" />

                <div className="orb-highlight absolute inset-[8%] rounded-full" />

                <div className="relative z-10 flex flex-col items-center">
                  <FiCode className="text-[#B6FF5C] text-4xl sm:text-5xl md:text-7xl mb-3 md:mb-4" />

                  <span className="text-white text-xl sm:text-2xl md:text-3xl font-bold tracking-tighter">
                    &lt;DEV /&gt;
                  </span>

                  <span className="text-gray-400 text-[8px] sm:text-[10px] tracking-[0.25em] sm:tracking-[0.35em] mt-3">
                    BUILDING IDEAS
                  </span>
                </div>
              </div>
            </motion.div>

            {/* Floating Code Card */}
            <motion.div
              animate={{ y: [-8, 8, -8] }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute top-[12%] right-0 sm:right-[-2%] md:right-[-5%] bg-[#111510]/90 backdrop-blur-xl border border-[#B6FF5C]/20 rounded-xl p-3 sm:p-4 shadow-xl"
            >
              <p className="text-[#B6FF5C] text-[10px] sm:text-xs mb-2">
                {"// Small goals and conquer them"}
              </p>

              <p className="text-gray-300 text-[10px] sm:text-xs font-mono">
                learn();
                <br />
                build();
                <br />
                improve();
              </p>
            </motion.div>

            {/* Floating Status Card */}
            <motion.div
              animate={{ y: [8, -8, 8] }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute bottom-[12%] left-0 sm:left-[-2%] md:left-[-5%] bg-[#111510]/90 backdrop-blur-xl border border-white/10 rounded-xl p-3 sm:p-4"
            >
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-[#B6FF5C] rounded-full shrink-0" />

                <div>
                  <p className="text-white text-[10px] sm:text-xs font-medium">
                    Always Learning
                  </p>

                  <p className="text-gray-500 text-[9px] sm:text-[10px] mt-1">
                    Growing every day.
                  </p>
                </div>
              </div>
            </motion.div>

          </div>
        </motion.div>
      </div>

      {/* Bottom Label */}
      <div className="hidden lg:block absolute bottom-8 right-12 text-[10px] tracking-[0.4em] text-gray-600">
        DESIGN · DEVELOP · DEPLOY
      </div>
    </section>
  );
}

export default Hero;