import ImgHero from "../public/images/Profile.png";
import { FaInstagram, FaLinkedin, FaGithub, FaWhatsapp } from "react-icons/fa";

function App() {
  return (
    <>
      <div className="scroll-smooth overflow-x-hidden w-full">
        {/* Navbar */}
        <div className="navbar bg-base-100 flex justify-between fixed top-0 right-0 left-0 z-50 px-4 md:px-8">
          <div className="flex items-center">
            <div className="w-3 h-3 bg-cyan-900"></div>
            <div className="flex justify-center items-center">
              <a className="btn btn-ghost text-lg md:text-xl px-2">
                Hifni Ardhan Asykari
              </a>
              <div className="hidden sm:flex justify-center items-center pt-1">
                <span>/</span>
                <a className="btn btn-ghost text-sm px-2">
                  Fullstack Developer
                </a>
              </div>
            </div>
          </div>
          <div className="flex-none">
            <ul className="menu menu-horizontal px-1">
              <li>
                <a href="#About">About Me</a>
              </li>
              <li>
                <a href="#Resume">Resume</a>
              </li>
              <li>
                <a href="#Project">Project</a>
              </li>
              <li>
                <a href="#Contact">Contact</a>
              </li>
            </ul>
          </div>
        </div>
        {/*  hero section */}
        <section
          id="About"
          className="relative min-h-screen flex items-center pt-20 pb-10"
        >
          <div className="hidden lg:block bg-cyan-950 absolute top-0 left-0 h-full w-1/3 -z-10" />
          <div className="container ml-27 lg:px-29 flex flex-col lg:flex-row items-center justify-center gap-12">
            <div className="bg-cyan-800 pt-9 px-10 shadow-lg pb-4 shadow-amber-50 flex flex-col items-center">
              <img
                src={ImgHero}
                alt="Tailwind CSS hero component"
                className="w-54 h-64 object-cover rounded-4xl"
              />
              <div className="px-4 pt-3 text-center">
                <p className="font-bold text-3xl text-amber-50">Hifni Ardhan</p>
                <p className="text-yellow-300">----</p>
                <p className="text-white">Fullstack Developer</p>
              </div>
              <div className="bg-amber-50 mt-4 w-full flex items-center justify-center gap-7 py-2 text-2xl rounded-md">
                {/* Instagram */}
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="hover:text-pink-400 transition-transform hover:scale-110"
                >
                  <FaInstagram />
                </a>

                {/* LinkedIn */}
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="hover:text-blue-400 transition-transform hover:scale-110"
                >
                  <FaLinkedin />
                </a>

                {/* GitHub */}
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="hover:text-gray-400 transition-transform hover:scale-110"
                >
                  <FaGithub />
                </a>
                <a
                  href="https://wa.me"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  className="hover:text-green-400 transition-transform hover:scale-110"
                >
                  <FaWhatsapp />
                </a>
              </div>
            </div>

            <div className="flex flex-col gap-5 max-w-xl text-center lg:text-left items-center lg:items-start">
              <p className="font-extrabold text-5xl lg:text-7xl">Hello</p>
              <p className="font-semibold text-xl lg:text-2xl">
                Here's who I am & what I do
              </p>
              <div className="grid grid-cols-2 gap-5 w-fit">
                <a
                  href="#Resume"
                  className="btn btn-warning text-white rounded-4xl px-9"
                >
                  Resume
                </a>
                <a
                  href="#Project"
                  className="btn btn-outline btn-warning rounded-4xl px-9"
                >
                  Project
                </a>
              </div>

              <p>
                I'm a Full Stack Developer who loves bringing ideas to life on
                the web. Whether I'm crafting clean, intuitive user interfaces
                or designing reliable backend systems.
              </p>
              <p>
                I thrive on building complete solutions that make an impact.
              </p>
              <p>
                Feel free to explore my work and get in touch if you'd like to
                collaborate.
              </p>
            </div>
          </div>
        </section>
        {/* Resume Page */}
        <section
          id="Resume"
          className="w-full min-h-screen grid items-center justify-center py-26 bg-cyan-950 gap-7 "
        >
          <div className="flex justify-center items-center gap-1">
            <div className="w-4 h-4 bg-yellow-300"></div>
            <p className="text-4xl font-extrabold text-white">Resume</p>
          </div>
          <div className="flex justify-center items-center gap-65">
            <p className="text-2xl font-semibold  text-amber-300">Experience</p>
            <a
              href="/file/CV.pdf"
              className="btn btn-warning text-white rounded-4xl px-9"
            >
              Download CV
            </a>
          </div>
          <div className="max-w-2xl mx-auto bg-white p-10 md:p-16 shadow-xl">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
              <div className="md:col-span-5">
                <p className="text-blue-500 font-bold text-lg">
                  2024 - Present
                </p>
                <p className="uppercase text-sm font-semibold tracking-wider text-gray-900 mt-2">
                  Front-End Developer
                </p>
                <p className="text-sm text-gray-700 mt-1">Inibisa</p>
                <p className="text-sm text-gray-600 mt-4">Yogyakarta</p>
              </div>
              <div className="md:col-span-7 text-sm text-gray-700 leading-relaxed space-y-4">
                <p>
                  I'm a passionate Front-End Developer dedicated to building
                  clean, responsive, and user-friendly web interfaces.
                </p>
                <p>
                  Every line of code I write focuses on performance,
                  accessibility, and pixel-perfect design to bring your vision
                  to life on any screen.
                </p>
              </div>
            </div>
          </div>
          <div className="flex justify-start pl-16">
            <p className="text-2xl font-semibold  text-amber-300">Education</p>
          </div>
          <div className="max-w-2xl mx-auto bg-white p-10 md:p-16 shadow-xl">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
              <div className="md:col-span-5">
                <p className="text-blue-500 font-bold text-lg">2020 - 2024</p>
                <p className="uppercase text-sm font-semibold tracking-wider text-gray-900 mt-2">
                  Universitas Alma Ata
                </p>
                <p className="text-sm text-gray-700 mt-1">
                  Undergraduate Degree
                </p>
                <p className="text-sm text-gray-600 mt-4">Yogyakarta</p>
              </div>
              <div className="md:col-span-7 text-sm text-gray-700 leading-relaxed space-y-4">
                <p>
                  I'm an Informatics student with a dedicated to building clean,
                  responsive, and user-friendly web interfaces.
                </p>
                <p>
                  Combining my academic foundation in computer science with
                  modern web technologies, and pixel-perfect design to bring
                  ideas to life on any screen.
                </p>
              </div>
            </div>
          </div>
          <div className="bg-white max-w-4xl p-8 md:p-14 shadow-xl mt-10">
            <div className="mb-12">
              <h2 className="text-2xl font-bold mb-8">Professional skillset</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-y-5 gap-x-8">
                <div className="flex items-center gap-3">
                  <span className="w-3 h-3 bg-blue-500 shrink-0"></span>
                  <span className="text-sm md:text-base">
                    Frontend Development
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="w-3 h-3 bg-blue-500 shrink-0"></span>
                  <span className="text-sm md:text-base">
                    Backend Development
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="w-3 h-3 bg-blue-500 shrink-0"></span>
                  <span className="text-sm md:text-base">
                    Teamwork & Collaboration
                  </span>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-bold mb-8 text-gray-900">
                Languages
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-y-5 gap-x-8">
                <div className="flex items-center gap-3">
                  <span className="w-3 h-3 bg-blue-500 shrink-0"></span>
                  <span className="text-sm md:text-base">
                    Indonesian (native)
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="w-3 h-3 bg-blue-500 shrink-0"></span>
                  <span className="text-sm md:text-base">
                    English (proficient)
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}

export default App;
