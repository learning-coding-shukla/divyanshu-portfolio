import { motion } from "framer-motion";
import {
  FiBookOpen,
  FiCode,
  FiLayers,
  FiTrendingUp,
  FiTarget,
  FiArrowUpRight,
} from "react-icons/fi";

const journey = [
  {
    number: "01",
    period: "2025 — 2029",
    title: "B.Tech — Computer Science",
    organization: "HNBGU",
    description:
      "Pursuing Bachelor of Technology in Computer Science and Engineering, strengthening my foundations in programming, computer science and software development.",
    icon: <FiBookOpen />,
    status: "IN PROGRESS",
  },
  {
    number: "02",
    period: "PROJECT DEVELOPMENT",
    title: "Building KnightHub",
    organization: "Full Stack Development",
    description:
      "Developed a chess platform featuring multiplayer gameplay, real-time communication, computer opponents, player profiles and rating systems.",
    icon: <FiCode />,
    status: "PROJECT BUILT",
  },
  {
    number: "03",
    period: "PROJECT DEVELOPMENT",
    title: "Creating TOTAL_SSB",
    organization: "Frontend Development",
    description:
      "Working on a preparation platform for NDA and SSB aspirants, bringing psychological tests and preparation resources into one place.",
    icon: <FiLayers />,
    status: "PROJECT BUILT",
  },
  {
    number: "04",
    period: "CURRENT FOCUS",
    title: "Expanding My Skills",
    organization: "Continuous Learning",
    description:
      "Strengthening full-stack development skills, improving problem-solving abilities and exploring Data Analytics.",
    icon: <FiTrendingUp />,
    status: "ONGOING",
  },
];

function Journey() {
  return (
    <section
      id="journey"
      className="relative px-5 sm:px-6 md:px-12 py-20 sm:py-24 md:py-36 overflow-hidden"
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
              THE JOURNEY SO FAR
            </span>
          </div>

          <h2 className="text-[clamp(2.8rem,7vw,4.5rem)] leading-[1.05] font-bold tracking-tighter">
            Learning.
            <br />

            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#B6FF5C] to-[#6F9F36]">
              Building.
            </span>
          </h2>

          <p className="text-gray-400 max-w-xl mt-6 sm:mt-7 text-sm sm:text-base md:text-lg leading-relaxed">
            Every project, every challenge and every new concept
            contributes to my journey as a developer.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative mt-12 sm:mt-16 md:mt-20">

          {/* Vertical Line */}
          <div className="absolute left-5 sm:left-6 md:left-8 top-4 bottom-4 w-px bg-gradient-to-b from-[#B6FF5C] via-[#B6FF5C]/30 to-transparent" />

          <div className="space-y-8 sm:space-y-10 md:space-y-12">

            {journey.map((item, index) => (

              <motion.div
                key={item.number}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.12,
                }}
                className="relative flex items-start gap-4 sm:gap-6 md:gap-12"
              >

                {/* Timeline Icon */}
                <div className="relative z-10 shrink-0">

                  <div className="w-10 h-10 sm:w-12 sm:h-12 md:w-16 md:h-16 rounded-full border border-[#B6FF5C]/40 bg-[#111510] flex items-center justify-center text-[#B6FF5C] text-lg sm:text-xl md:text-2xl shadow-[0_0_25px_rgba(182,255,92,0.08)]">
                    {item.icon}
                  </div>

                </div>

                {/* Content */}
                <div className="flex-1 min-w-0 pb-2">

                  <div className="group relative p-4 sm:p-6 md:p-8 rounded-2xl sm:rounded-3xl border border-white/10 bg-white/[0.02] hover:border-[#B6FF5C]/30 hover:bg-[#B6FF5C]/[0.02] transition-all duration-500">

                    {/* Top */}
                    <div className="flex flex-wrap items-center justify-between gap-3">

                      <span className="text-[#B6FF5C] text-[10px] sm:text-xs tracking-[0.12em] font-mono">
                        {item.period}
                      </span>

                      <span className="text-[9px] sm:text-[10px] tracking-widest text-gray-500 border border-white/10 rounded-full px-2.5 sm:px-3 py-1">
                        {item.status}
                      </span>

                    </div>

                    {/* Title */}
                    <div className="mt-5 sm:mt-6">

                      <span className="text-gray-600 text-xs font-mono">
                        / {item.number}
                      </span>

                      <h3 className="text-xl sm:text-2xl md:text-3xl font-bold mt-2 pr-5 sm:pr-8 group-hover:text-[#B6FF5C] transition-colors">
                        {item.title}
                      </h3>

                      <p className="text-gray-500 text-xs sm:text-sm mt-2">
                        {item.organization}
                      </p>

                    </div>

                    {/* Description */}
                    <p className="text-gray-400 text-sm sm:text-base leading-relaxed mt-4 sm:mt-5 max-w-2xl">
                      {item.description}
                    </p>

                    {/* Decorative Arrow */}
                    <FiArrowUpRight className="absolute bottom-5 right-5 sm:bottom-7 sm:right-7 text-gray-600 group-hover:text-[#B6FF5C] group-hover:-translate-y-1 group-hover:translate-x-1 transition-all" />

                  </div>

                </div>

              </motion.div>

            ))}

          </div>

        </div>

        {/* Closing Statement */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-16 sm:mt-20 md:mt-24 p-6 sm:p-8 md:p-12 rounded-2xl sm:rounded-3xl border border-[#B6FF5C]/20 bg-gradient-to-br from-[#B6FF5C]/[0.07] to-transparent"
        >

          <div className="flex items-center gap-3 text-[#B6FF5C]">
            <FiTarget className="text-lg sm:text-xl" />

            <span className="text-[10px] sm:text-xs tracking-[0.2em]">
              THE NEXT CHAPTER
            </span>
          </div>

          <h3 className="text-[clamp(1.9rem,5vw,3rem)] leading-tight font-bold mt-5 sm:mt-6 tracking-tight">
            Still learning.
            <br />

            <span className="text-[#B6FF5C]">
              Still becoming.
            </span>
          </h3>

          <p className="text-gray-400 text-sm sm:text-base mt-4 sm:mt-5 max-w-lg leading-relaxed">
            I believe growth comes from curiosity, consistency
            and the courage to build things beyond my comfort zone.
          </p>

        </motion.div>

      </div>
    </section>
  );
}

export default Journey;