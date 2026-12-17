import { FiArrowUpRight, FiArrowUp } from "react-icons/fi";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";

function Footer() {
  const currentYear = new Date().getFullYear();

  const navigationLinks = [
    ["Home", "#home"],
    ["About", "#about"],
    ["Skills", "#skills"],
    ["Projects", "#projects"],
    ["Journey", "#journey"],
    ["Contact", "#contact"],
  ];

  const socialButtonClass =
    "flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/10 text-gray-400 transition-all duration-300 hover:border-[#B6FF5C] hover:text-[#B6FF5C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B6FF5C]";

  return (
    <footer className="border-t border-white/10 px-5 sm:px-6 md:px-12">
      <div className="mx-auto max-w-7xl py-10 sm:py-12 md:py-14">
        {/* Main Footer */}
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr] lg:gap-12">
          {/* Brand */}
          <div>
            <a
              href="#home"
              aria-label="Divyanshu Shukla - Back to home"
              className="group inline-flex rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B6FF5C]"
            >
              <img
                src="/profile.webp"
                alt="Divyanshu Shukla"
                className="h-14 w-14 rounded-full border-2 border-[#B6FF5C]/40 object-cover transition-all duration-300 group-hover:scale-105 group-hover:border-[#B6FF5C] group-hover:shadow-[0_0_20px_rgba(182,255,92,0.2)]"
              />
            </a>

            <p className="mt-4 max-w-xs text-sm leading-relaxed text-gray-500">
              Building digital experiences with curiosity, creativity and code.
            </p>

            <p className="mt-5 text-xs tracking-widest text-[#B6FF5C]">
              LEARN. BUILD. IMPROVE.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <p className="mb-5 text-xs tracking-widest text-gray-500">
              NAVIGATION
            </p>

            <div className="grid grid-cols-2 gap-x-8 sm:gap-x-10 gap-y-4">
              {navigationLinks.map(([name, link]) => (
                <a
                  key={name}
                  href={link}
                  className="w-fit text-sm text-gray-400 transition-colors hover:text-[#B6FF5C] focus-visible:outline-none focus-visible:text-[#B6FF5C]"
                >
                  {name}
                </a>
              ))}
            </div>
          </div>

          {/* Social */}
          <div>
            <p className="mb-5 text-xs tracking-widest text-gray-500">
              SOCIAL LINKS
            </p>

            <div className="flex flex-wrap gap-3">
              <a
                href="https://github.com/learning-coding-shukla"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit GitHub profile"
                className={socialButtonClass}
              >
                <FaGithub />
              </a>

              <a
                href="https://www.linkedin.com/in/divyanshu-shukla-8b102b382/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit LinkedIn profile"
                className={socialButtonClass}
              >
                <FaLinkedinIn />
              </a>

              <a
                href="#home"
                aria-label="Back to top"
                className={socialButtonClass}
              >
                <FiArrowUp />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="mt-12 sm:mt-14 md:mt-16 border-t border-white/10 pt-6 sm:pt-7">
          <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-gray-600">
              © {currentYear} Divyanshu Shukla. All rights reserved.
            </p>

            <p className="flex items-center gap-2 text-xs text-gray-600">
              Designed & Built with
              <span className="text-[#B6FF5C]">♥</span>
              and React.
            </p>

            <a
              href="#home"
              className="flex items-center gap-2 text-xs text-gray-500 transition-colors hover:text-[#B6FF5C] focus-visible:outline-none focus-visible:text-[#B6FF5C]"
            >
              BACK TO TOP
              <FiArrowUpRight />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
