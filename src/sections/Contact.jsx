import { motion } from "framer-motion";
import {
  FiArrowUpRight,
  FiMail,
  FiGithub,
  FiLinkedin,
  FiMessageCircle,
} from "react-icons/fi";

const socialLinks = [
  {
    name: "GitHub",
    username: "learning-coding-shukla",
    icon: <FiGithub />,
    link: "https://github.com/learning-coding-shukla",
  },
  {
    name: "LinkedIn",
    username: "Connect professionally",
    icon: <FiLinkedin />,
    link: "https://www.linkedin.com/in/divyanshu-shukla-8b102b382/",
  },
];

function Contact() {
  const email = "itsdivyanshu012@gmail.com";

  const emailSubject = encodeURIComponent("Let's Connect - Portfolio Inquiry");
  const emailBody = encodeURIComponent(
    "Hello Divyanshu,\n\nI visited your portfolio and would like to connect with you.\n\n"
  );

  return (
    <section
      id="contact"
      className="relative overflow-hidden px-5 sm:px-6 md:px-12 py-20 sm:py-24 md:py-36"
    >
      <div className="relative mx-auto max-w-7xl">
        {/* Background Glow */}
        <div className="pointer-events-none absolute -right-20 top-20 h-64 w-64 sm:h-80 sm:w-80 md:h-96 md:w-96 rounded-full bg-[#B6FF5C]/[0.06] blur-[100px] md:blur-[120px]" />

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="mb-5 sm:mb-6 flex items-center gap-3">
            <span className="h-[2px] w-6 sm:w-8 bg-[#B6FF5C]" />

            <span className="text-[10px] sm:text-xs tracking-[0.2em] sm:tracking-[0.3em] text-[#B6FF5C]">
              HAVE A PROJECT IN MIND?
            </span>
          </div>

          <h2 className="text-[clamp(2.8rem,9vw,7rem)] font-bold leading-[1.05] tracking-tighter">
            Let's build
            <br />
            something
            <br />
            <span className="bg-gradient-to-r from-[#B6FF5C] to-[#6F9F36] bg-clip-text text-transparent">
              together.
            </span>
          </h2>

          <p className="mt-6 sm:mt-8 max-w-xl text-sm sm:text-base md:text-lg leading-relaxed text-gray-400">
            Have an interesting idea, collaboration opportunity, or just want
            to talk about technology? I'd love to hear from you.
          </p>
        </motion.div>

        {/* Contact Cards */}
        <div className="mt-12 sm:mt-16 grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
          {/* Email Card */}
          <motion.a
            href={`mailto:${email}?subject=${emailSubject}&body=${emailBody}`}
            whileHover={{ y: -6 }}
            whileTap={{ scale: 0.99 }}
            className="group block rounded-2xl sm:rounded-3xl border border-white/10 bg-white/[0.02] p-5 sm:p-7 md:p-10 transition-all duration-500 hover:border-[#B6FF5C]/40 hover:bg-[#B6FF5C]/[0.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B6FF5C]"
          >
            <div className="flex items-start justify-between">
              <div className="flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-xl sm:rounded-2xl bg-[#B6FF5C]/10 text-xl sm:text-2xl text-[#B6FF5C]">
                <FiMail />
              </div>

              <FiArrowUpRight className="text-xl sm:text-2xl text-gray-500 transition-all group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-[#B6FF5C]" />
            </div>

            <p className="mt-8 sm:mt-10 text-xs sm:text-sm text-gray-500">
              DROP ME AN EMAIL
            </p>

            <h3 className="mt-3 break-all text-base sm:text-xl md:text-2xl font-semibold transition-colors group-hover:text-[#B6FF5C]">
              {email}
            </h3>

            <p className="mt-3 text-xs sm:text-sm text-gray-500">
              I'm always open to meaningful conversations.
            </p>
          </motion.a>

          {/* Availability Card */}
          <motion.div
            whileHover={{ y: -6 }}
            className="rounded-2xl sm:rounded-3xl border border-white/10 bg-white/[0.02] p-5 sm:p-7 md:p-10 transition-colors duration-500 hover:border-white/20"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex h-12 w-12 sm:h-14 sm:w-14 shrink-0 items-center justify-center rounded-xl sm:rounded-2xl bg-white/[0.05] text-xl sm:text-2xl text-[#B6FF5C]">
                <FiMessageCircle />
              </div>

              <div className="flex items-center gap-2 rounded-full border border-[#B6FF5C]/20 bg-[#B6FF5C]/[0.05] px-2.5 sm:px-3 py-2">
                <span className="relative flex h-2 w-2 shrink-0">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#B6FF5C] opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#B6FF5C]" />
                </span>

                <span className="text-[9px] sm:text-xs text-[#B6FF5C] whitespace-nowrap">
                  OPEN TO OPPORTUNITIES
                </span>
              </div>
            </div>

            <p className="mt-8 sm:mt-10 text-xs sm:text-sm text-gray-500">
              CURRENT STATUS
            </p>

            <h3 className="mt-3 text-lg sm:text-xl md:text-2xl font-semibold">
              Let's Create Something
            </h3>

            <p className="mt-3 text-xs sm:text-sm leading-relaxed text-gray-500">
              Interested in development projects, collaborations and
              opportunities to learn and grow.
            </p>
          </motion.div>
        </div>

        {/* Social Links */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-14 sm:mt-16 md:mt-20"
        >
          <p className="mb-5 sm:mb-7 text-[10px] sm:text-xs tracking-[0.2em] sm:tracking-[0.25em] text-gray-500">
            FIND ME AROUND THE WEB
          </p>

          <div className="grid grid-cols-1 min-[420px]:grid-cols-2 gap-3 sm:gap-4">
            {socialLinks.map((social) => (
              <a
                key={social.name}
                href={social.link}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit my ${social.name} profile`}
                className="group flex min-w-0 items-center gap-3 sm:gap-4 rounded-xl sm:rounded-2xl border border-white/10 bg-white/[0.02] px-4 sm:px-6 py-4 transition-all duration-300 hover:border-[#B6FF5C]/40 hover:bg-[#B6FF5C]/[0.04] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B6FF5C]"
              >
                <span className="shrink-0 text-lg sm:text-xl text-gray-400 transition-colors group-hover:text-[#B6FF5C]">
                  {social.icon}
                </span>

                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium text-white">
                    {social.name}
                  </p>

                  <p className="mt-1 truncate text-xs text-gray-600">
                    {social.username}
                  </p>
                </div>

                <FiArrowUpRight className="shrink-0 text-gray-600 transition-colors group-hover:text-[#B6FF5C]" />
              </a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Contact;