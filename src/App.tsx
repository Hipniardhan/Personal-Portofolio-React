import ImgHero from "../public/images/Profile.png";
import { FaInstagram, FaLinkedin, FaGithub, FaWhatsapp } from "react-icons/fa";

function App() {
  return (
    <div className="scroll-smooth overflow-x-hidden w-full">
      <div className="navbar bg-base-100 fixed top-0 right-0 left-0 z-50 px-4 md:px-8">
        <div className="flex-1 flex items-center min-w-0">
          <div className="w-3 h-3 bg-cyan-900 shrink-0 mr-1"></div>
          <a
            href="#About"
            className="btn btn-ghost text-base sm:text-lg md:text-xl px-2 truncate"
          >
            Hifni Ardhan Asykari
          </a>
          <div className="hidden lg:flex items-center">
            <span className="text-gray-400">/</span>
            <a href="#About" className="btn btn-ghost text-sm px-2 font-normal">
              Fullstack Developer
            </a>
          </div>
        </div>

        <div className="hidden md:flex flex-none">
          <ul className="menu menu-horizontal px-1 gap-1">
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

        <div className="dropdown dropdown-end md:hidden flex-none">
          <div
            tabIndex={0}
            role="button"
            className="btn btn-ghost btn-square"
            aria-label="Open menu"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </div>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-50 mt-3 w-44 p-2 shadow-lg"
          >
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

      <section
        id="About"
        className="relative min-h-screen flex items-center pt-24 pb-16 px-4 md:px-8 lg:px-16"
      >
        <div className="hidden lg:block bg-cyan-950 absolute top-0 left-0 h-full w-1/3 -z-10" />

        <div className="w-full max-w-6xl mx-auto flex flex-col lg:flex-row items-center justify-center gap-10 md:gap-12 lg:gap-16">
          <div className="w-full max-w-xs sm:max-w-sm bg-cyan-800 pt-9 px-6 sm:px-10 pb-5 shadow-lg shadow-amber-50 flex flex-col items-center">
            <img
              src={ImgHero}
              alt="Hifni Ardhan"
              className="w-48 h-56 sm:w-56 sm:h-64 object-cover rounded-3xl"
            />
            <div className="px-4 pt-4 text-center">
              <p className="font-bold text-2xl sm:text-3xl text-amber-50">
                Hifni Ardhan
              </p>
              <p className="text-yellow-300">----</p>
              <p className="text-white text-sm sm:text-base">
                Fullstack Developer
              </p>
            </div>
            <div className="bg-amber-50 mt-5 w-full flex items-center justify-center gap-6 py-2.5 text-xl sm:text-2xl rounded-md">
              <a
                href="https://instagram.com/pemosoul"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="hover:text-pink-400 transition-transform hover:scale-110"
              >
                <FaInstagram />
              </a>
              <a
                href="https://www.linkedin.com/in/hifni-ardhan-6bb936290"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="hover:text-blue-400 transition-transform hover:scale-110"
              >
                <FaLinkedin />
              </a>
              <a
                href="https://github.com/Hipniardhan"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="hover:text-gray-400 transition-transform hover:scale-110"
              >
                <FaGithub />
              </a>
              <a
                href="https://wa.me/6281460369629"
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
            <p className="font-extrabold text-5xl md:text-6xl lg:text-7xl">
              Hello
            </p>
            <p className="font-semibold text-lg md:text-xl lg:text-2xl">
              Here's who I am & what I do
            </p>
            <div className="flex flex-wrap justify-center lg:justify-start gap-4">
              <a
                href="#Resume"
                className="btn btn-warning text-white rounded-full px-8"
              >
                Resume
              </a>
              <a
                href="#Project"
                className="btn btn-outline btn-warning rounded-full px-8"
              >
                Project
              </a>
            </div>

            <div className="space-y-3 text-sm sm:text-base leading-relaxed">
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
        </div>
      </section>

      <section
        id="Resume"
        className="w-full min-h-screen flex flex-col items-center justify-center px-4 md:px-8 py-24 bg-cyan-950 gap-8"
      >
        <div className="flex justify-center items-center gap-2">
          <div className="w-4 h-4 bg-yellow-300"></div>
          <p className="text-3xl md:text-4xl font-extrabold text-white">
            Resume
          </p>
        </div>

        <div className="w-full max-w-3xl flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-2xl font-semibold text-amber-300">Experience</p>
          <a
            href="/file/CV.pdf"
            className="btn btn-warning text-white rounded-full px-8"
          >
            Download CV
          </a>
        </div>

        <div className="w-full max-w-3xl bg-white p-6 sm:p-10 md:p-14 shadow-xl">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8">
            <div className="md:col-span-5">
              <p className="text-blue-500 font-bold text-lg">2024 - Present</p>
              <p className="uppercase text-sm font-semibold tracking-wider text-gray-900 mt-2">
                Front-End Developer
              </p>
              <p className="text-sm text-gray-700 mt-1">Inibisa</p>
              <p className="text-sm text-gray-600 mt-3 md:mt-4">Yogyakarta</p>
            </div>
            <div className="md:col-span-7 text-sm text-gray-700 leading-relaxed space-y-4">
              <p>
                I'm a passionate Front-End Developer dedicated to building
                clean, responsive, and user-friendly web interfaces.
              </p>
              <p>
                Every line of code I write focuses on performance,
                accessibility, and pixel-perfect design to bring your vision to
                life on any screen.
              </p>
            </div>
          </div>
        </div>

        <div className="w-full max-w-3xl flex justify-center sm:justify-start mt-4">
          <p className="text-2xl font-semibold text-amber-300">Education</p>
        </div>

        <div className="w-full max-w-3xl bg-white p-6 sm:p-10 md:p-14 shadow-xl">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8">
            <div className="md:col-span-5">
              <p className="text-blue-500 font-bold text-lg">2020 - 2024</p>
              <p className="uppercase text-sm font-semibold tracking-wider text-gray-900 mt-2">
                Universitas Alma Ata
              </p>
              <p className="text-sm text-gray-700 mt-1">Undergraduate Degree</p>
              <p className="text-sm text-gray-600 mt-3 md:mt-4">Yogyakarta</p>
            </div>
            <div className="md:col-span-7 text-sm text-gray-700 leading-relaxed space-y-4">
              <p>
                I'm an Informatics student dedicated to building clean,
                responsive, and user-friendly web interfaces.
              </p>
              <p>
                Combining my academic foundation in computer science with modern
                web technologies, and pixel-perfect design to bring ideas to
                life on any screen.
              </p>
            </div>
          </div>
        </div>

        <div className="w-full max-w-3xl bg-white p-6 sm:p-10 md:p-14 shadow-xl mt-4">
          <div className="mb-10">
            <h2 className="text-2xl font-bold mb-6 text-gray-900">
              Professional skillset
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-8">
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
            <h2 className="text-2xl font-bold mb-6 text-gray-900">Languages</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-8">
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

      <section
        id="Project"
        className="w-full min-h-screen flex flex-col items-center justify-center px-4 md:px-8 py-24 bg-cyan-950 gap-8"
      >
        <div className="flex justify-center items-center gap-2">
          <div className="w-4 h-4 bg-yellow-300"></div>
          <p className="text-3xl md:text-4xl font-extrabold text-white">
            Project
          </p>
        </div>

        <div className="w-full max-w-3xl px-2 md:px-6">
          <p className="text-white text-base md:text-lg text-center leading-relaxed">
            I'm a Fullstack Developer who loves bringing ideas to life through
            code. Whether I'm designing smooth front-end interactions or
            building reliable server-side architectures, I enjoy working across
            the entire web development stack. Take a look at my work below to
            see what I've been building lately.
          </p>
        </div>

        <div className="w-full max-w-4xl flex flex-col gap-8">
          <div className="card lg:card-side bg-base-100 w-full shadow-lg overflow-hidden">
            <div className="card-body justify-center lg:w-1/2">
              <p className="text-yellow-400 font-bold text-2xl md:text-3xl">
                Kontrakanku
              </p>
              <div className="flex items-center gap-3 mt-1">
                <p className="uppercase text-sm font-semibold tracking-wider text-gray-900">
                  Property Management
                </p>
                <a
                  href="https://github.com/Hipniardhan/kontrakanku"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="text-lg hover:text-gray-400 transition-transform hover:scale-110"
                >
                  <FaGithub />
                </a>
              </div>
              <p className="text-sm md:text-base text-gray-600 mt-4 leading-relaxed">
                A rental property management system to monitor occupied/vacant
                units, rent billing status, payment history, and WhatsApp
                billing reminders.
              </p>
            </div>
            <figure className="lg:w-1/2 shrink-0">
              <img
                src="https://hipniardhan.github.io/talktomewithbento/assets/img/kontrakanku.png"
                alt="Kontrakanku"
                className="w-full h-56 md:h-64 lg:h-full object-cover"
              />
            </figure>
          </div>

          <div className="card lg:card-side bg-base-100 w-full shadow-lg overflow-hidden">
            <div className="card-body justify-center lg:w-1/2">
              <p className="text-yellow-400 font-bold text-2xl md:text-3xl">
                Rtech Inspect
              </p>
              <div className="flex items-center gap-3 mt-1">
                <p className="uppercase text-sm font-semibold tracking-wider text-gray-900">
                  Admin Dashboard
                </p>
                <a
                  href="https://github.com/Hipniardhan/Rtech-Inspect"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="text-lg hover:text-gray-400 transition-transform hover:scale-110"
                >
                  <FaGithub />
                </a>
              </div>
              <p className="text-sm md:text-base text-gray-600 mt-4 leading-relaxed">
                An inspection monitoring admin dashboard for scheduling
                inspector orders, tracking active orders, viewing recaps, and
                managing staff data.
              </p>
            </div>
            <figure className="lg:w-1/2 shrink-0">
              <img
                src="https://hipniardhan.github.io/talktomewithbento/assets/img/rtech-inspect.png"
                alt="Rtech Inspect"
                className="w-full h-56 md:h-64 lg:h-full object-cover"
              />
            </figure>
          </div>

          <div className="card lg:card-side bg-base-100 w-full shadow-lg overflow-hidden">
            <div className="card-body justify-center lg:w-1/2">
              <p className="text-yellow-400 font-bold text-2xl md:text-3xl">
                MoneyGemen
              </p>
              <div className="flex items-center gap-3 mt-1">
                <p className="uppercase text-sm font-semibold tracking-wider text-gray-900">
                  Finance App
                </p>
                <a
                  href="https://github.com/Hipniardhan/moneygemen"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="text-lg hover:text-gray-400 transition-transform hover:scale-110"
                >
                  <FaGithub />
                </a>
              </div>
              <p className="text-sm md:text-base text-gray-600 mt-4 leading-relaxed">
                A personal finance web app to track income, expenses, category
                breakdowns with donut charts, and transaction history.
              </p>
            </div>
            <figure className="lg:w-1/2 shrink-0">
              <img
                src="https://hipniardhan.github.io/talktomewithbento/assets/img/kontrakanku.png"
                alt="MoneyGemen"
                className="w-full h-56 md:h-64 lg:h-full object-cover"
              />
            </figure>
          </div>
        </div>
      </section>

      <section
        id="Contact"
        className="w-full min-h-screen flex flex-col items-center justify-center gap-10 px-4 md:px-8 py-24 bg-cyan-950"
      >
        <div className="flex justify-center items-center gap-3">
          <div className="w-4 h-4 bg-yellow-300"></div>
          <p className="text-3xl md:text-4xl font-extrabold text-white">
            Let's Talk
          </p>
        </div>

        <div className="w-full max-w-2xl bg-white p-6 sm:p-10 md:p-14 shadow-xl rounded-2xl">
          <form className="flex flex-col gap-6 md:gap-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
              <div className="flex flex-col">
                <label className="text-sm font-semibold text-black mb-2">
                  First Name *
                </label>
                <input
                  type="text"
                  required
                  className="w-full border-b border-black py-2 text-sm text-black bg-transparent focus:outline-none focus:border-[#0050FF]"
                />
              </div>

              <div className="flex flex-col">
                <label className="text-sm font-semibold text-black mb-2">
                  Last Name *
                </label>
                <input
                  type="text"
                  required
                  className="w-full border-b border-black py-2 text-sm text-black bg-transparent focus:outline-none focus:border-[#0050FF]"
                />
              </div>
            </div>

            <div className="flex flex-col">
              <label className="text-sm font-semibold text-black mb-2">
                Email *
              </label>
              <input
                type="email"
                required
                className="w-full border-b border-black py-2 text-sm text-black bg-transparent focus:outline-none focus:border-[#0050FF]"
              />
            </div>

            <div className="flex flex-col">
              <label className="text-sm font-semibold text-black mb-2">
                Subject
              </label>
              <input
                type="text"
                className="w-full border-b border-black py-2 text-sm text-black bg-transparent focus:outline-none focus:border-[#0050FF]"
              />
            </div>

            <div className="flex flex-col">
              <label className="text-sm font-semibold text-black mb-2">
                Message
              </label>
              <textarea
                rows={4}
                className="w-full border-b border-black py-2 text-sm text-black bg-transparent resize-none focus:outline-none focus:border-[#0050FF]"
              />
            </div>

            <div className="pt-2">
              <button
                type="submit"
                className="btn btn-warning text-white text-sm font-bold px-10 py-2.5 rounded-full transition-colors cursor-pointer"
              >
                Send
              </button>
            </div>
          </form>
        </div>
      </section>

      <footer className="bg-white w-full px-4 md:px-8 lg:px-16 py-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6 text-center md:text-left">
          <aside>
            <p className="text-sm text-gray-700">
              Copyright © {new Date().getFullYear()} - All right reserved
            </p>
          </aside>

          <div className="flex flex-col sm:flex-row items-center gap-6 sm:gap-10">
            <nav className="text-center">
              <h6 className="footer-title mb-1">Call</h6>
              <a href="tel:+6281360369629" className="link link-hover text-sm">
                +62-8136-0369-629
              </a>
            </nav>
            <nav className="text-center">
              <h6 className="footer-title mb-1">Email</h6>
              <a
                href="mailto:hifnia75@gmail.com"
                className="link link-hover text-sm"
              >
                hifnia75@gmail.com
              </a>
            </nav>
            <nav className="text-center">
              <h6 className="footer-title mb-1">Social</h6>
              <div className="flex justify-center items-center gap-4 text-lg">
                <a
                  href="https://instagram.com/pemosoul"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="hover:text-pink-400 transition-transform hover:scale-110"
                >
                  <FaInstagram />
                </a>
                <a
                  href="https://www.linkedin.com/in/hifni-ardhan-6bb936290"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="hover:text-blue-400 transition-transform hover:scale-110"
                >
                  <FaLinkedin />
                </a>
                <a
                  href="https://github.com/Hipniardhan"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="hover:text-gray-400 transition-transform hover:scale-110"
                >
                  <FaGithub />
                </a>
              </div>
            </nav>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
