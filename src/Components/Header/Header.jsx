import React, { useState, useEffect } from "react";
import { Menu, X, ChevronDown, ArrowUpRight } from "lucide-react";
import { Link, NavLink, useLocation } from "react-router-dom";
import logo from "../../assets/images/logoremove.png";
import hrNovaLogo from "../../assets/images/hrnova-logo.png";

const hrNova = { name: "HRNova", path: "https://hrnova-landing.vercel.app/" };

function HRNovaCard({ onNavigate }) {
  const linkProps = {
    href: hrNova.path,
    target: "_blank",
    rel: "noopener noreferrer",
    onClick: onNavigate,
  };

  return (
    <div className="rounded-lg px-4 py-2 text-center text-base font-medium text-gray-600 transition hover:bg-gray-50 lg:rounded-t-none lg:rounded-b-xl lg:py-3 lg:text-sm lg:text-gray-700 lg:hover:bg-blue-50">
      <a {...linkProps} className="block transition hover:text-blue-600">
        <img
          src={hrNovaLogo}
          alt="HRNova by TechnovaHub"
          width="709"
          height="292"
          className="mx-auto mb-1 w-40 rounded-lg"
        />
        <span className="text-xs">HR &amp; Finance Management</span>
      </a>
      <details className="mx-auto my-2 max-w-sm text-xs font-normal leading-5">
        <summary className="cursor-pointer hover:text-blue-600">Product details</summary>
        <div className="mt-2 text-left">
          <p className="font-semibold text-[#06367a]">Smarter HR. Stronger Workforce.</p>
          <p className="my-2">
            An intelligent HR and finance management platform that connects employee
            management, face attendance, payroll automation, leave management,
            performance tracking, invoicing, expenses and business insights in one
            unified workspace.
          </p>
          <ul className="list-disc space-y-1 pl-4 marker:text-[#f59b13]">
            <li>Employee and organizational management</li>
            <li>Face attendance and leave management</li>
            <li>Payroll automation</li>
            <li>Performance management</li>
            <li>Invoicing and expense management</li>
            <li>Reports and business analytics</li>
          </ul>
        </div>
      </details>
      <a {...linkProps} className="inline-flex items-center gap-1 rounded-lg bg-[#075db4] px-3 py-2 text-white transition hover:bg-blue-800">
        Explore HRNova <ArrowUpRight size={16} aria-hidden="true" />
      </a>
    </div>
  );
}

const navItems = [
  { name: "HOME", path: "/" },
  { name: "ABOUT US", path: "/about" },

  {
    name: "SERVICES",
    link: [
      { name: "Software Solutions", path: "/softwaresolutions" },
      { name: "Terms & Conditions", path: "/termsandCondition" },
    ],
  },
  {
    name: "PRODUCTS",
    link: [
      { name: "Nexion", path: "/product/nexion" },
      { name: "Trackpulse", path: "/product/trackpulse" },
      { name: "Techno Biz Connect", path: "/product/techno_biz_connect" },
      { name: "GMBot AI", path: "https://gmbot-murex.vercel.app/" },
      { name: "TechNovaLens", path: "https://technovalens-landingpage.vercel.app/" },
      hrNova,
    ],
  },

  {
    name: "EVENTS",
    link: [
      { name: "Gallery", path: "/gallery" },
      { name: "7Days-Ai-challange", path: "/7Days-AI-innovation" },
      { name: "Young Innovator", path: "/young-innovator" },
    ],
  },
  {
    name: "CAREER",
    link: [
      { name: "Internship Offered", path: "/courses" },
      { name: "Our Facilities", path: "/career/facilities" },
      { name: "Verify Certificate", path: "/verifyCertificate" },
      { name: "Neuro Science", path: "/career/neuro-science" },
    ],
  },
  
  { name: "CONTACT", path: "/contact" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const location = useLocation();

  const toggleMenu = () => {
    setIsOpen((prev) => !prev);
    setOpenDropdown(null);
  };

  const toggleDropdown = (name) => {
    setOpenDropdown((prev) => (prev === name ? null : name));
  };
  const isExternalLink = (path) => path?.startsWith("http");

  const getLinkClasses = (path) =>
    `text-[13px] xl:text-sm font-normal transition duration-200 ease-in-out pt-1 ${location.pathname === path
      ? "text-blue-700 border-b-2 border-blue-700"
      : "text-gray-900 hover:text-blue-600 hover:border-b-2 hover:border-blue-400"
    }`;

  const getDropdownButtonClasses = (name) =>
    `inline-flex items-center gap-1 text-[13px] xl:text-sm font-normal transition duration-200 ease-in-out pt-1 ${
      openDropdown === name
        ? "text-blue-700 border-b-2 border-blue-700"
        : "text-gray-900 hover:text-blue-600 hover:border-b-2 hover:border-blue-400"
    }`;

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
    setOpenDropdown(null);
  }, [location.pathname]);

  return (
    <nav className="fixed top-0 w-full z-50">
      <div
        className={`transition-all duration-300 ${isScrolled ? "backdrop-blur-md bg-white/90 shadow-sm py-1" : "bg-transparent py-2 md:py-3"
          }`}
        style={{ paddingBottom: "5px" }}
      >
        <div className="max-w-7xl mx-auto px-3 md:px-4">
          <div className="flex justify-between items-center h-14 md:h-16">
            {/* LOGO */}
            <Link to="/">
              <img
                src={logo}
                alt="logo"
                className="h-10 md:h-12 w-auto object-contain"
              />
            </Link>

            {/* DESKTOP NAV */}
            <div className="hidden lg:flex items-center gap-4 xl:gap-5">
              {navItems.map((item) => (
                <div key={item.name} className="relative flex items-center">
                  {item.path ? (
                    <Link to={item.path} className={getLinkClasses(item.path)}>
                      {item.name}
                    </Link>
                  ) : (
                    <button
                      type="button"
                      onClick={() => toggleDropdown(item.name)}
                      className={getDropdownButtonClasses(item.name)}
                    >
                      {item.name}
                      <ChevronDown
                        size={14}
                        className={`text-blue-500 transition-transform duration-300 ${openDropdown === item.name ? "rotate-180" : ""
                          }`}
                      />
                    </button>
                  )}

                  {/* DROPDOWN */}
                  {item.link && (
                    <div
                      className={`absolute top-full left-0 mt-2 w-56 rounded-xl bg-white shadow-xl border border-gray-100
                        ${item.link.includes(hrNova) ? "max-h-[calc(100dvh-6rem)] overflow-y-auto" : ""}
                        transform transition-all duration-300 ease-out
                        ${openDropdown === item.name
                          ? "opacity-100 translate-y-0 scale-100 visible"
                          : "opacity-0 -translate-y-3 scale-95 invisible pointer-events-none"
                        }`}
                    >
                      {item.link.map((sub, index) => (
                        sub === hrNova ? (
                          <HRNovaCard key={sub.name} onNavigate={() => setOpenDropdown(null)} />
                        ) : isExternalLink(sub.path) ? (
                          <a
                            key={sub.name}
                            href={sub.path}
                            onClick={() => setOpenDropdown(null)}
                            className={`block px-4 py-3 text-sm font-medium text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition
                            ${index === 0 ? "rounded-t-xl" : ""}
                            ${index === item.link.length - 1 ? "rounded-b-xl" : ""}`}
                          >
                            {sub.name}
                          </a>
                        ) : (
                          <Link
                            key={sub.name}
                            to={sub.path}
                            onClick={() => setOpenDropdown(null)}
                            className={`block px-4 py-3 text-sm font-medium text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition
                            ${index === 0 ? "rounded-t-xl" : ""}
                            ${index === item.link.length - 1 ? "rounded-b-xl" : ""}`}
                          >
                            {sub.name}
                          </Link>
                        )
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* MOBILE TOGGLE */}
            <button
              onClick={toggleMenu}
              className="lg:hidden p-2 rounded-md hover:bg-gray-100 transition"
              aria-label="Toggle menu"
              aria-expanded={isOpen}
            >
              {isOpen ? <X className="text-gray-900" /> : <Menu className="text-gray-900" />}
            </button>
          </div>
        </div>

        {/* MOBILE MENU */}
        <div
          className={`lg:hidden absolute top-full left-0 w-full transition-all duration-300 ease-in-out bg-white shadow-lg ${isOpen
            ? "max-h-[calc(100vh-84px)] opacity-100 overflow-y-auto"
            : "max-h-0 opacity-0 overflow-hidden"
            }`}
        >
          <div className="px-4 py-6 space-y-4 flex flex-col items-center">
            {navItems.flatMap((item) =>
              item.path ? (
                <NavLink
                  key={item.name}
                  to={item.path}
                  onClick={toggleMenu}
                  className={({ isActive }) =>
                    `block w-full text-center py-3 text-lg font-normal transition rounded-lg
                    ${isActive
                      ? "bg-blue-50 text-blue-700"
                      : "text-gray-800 hover:bg-gray-50 hover:text-blue-600"
                    }`
                  }
                >
                  {item.name}
                </NavLink>
              ) : (
                <div key={item.name} className="w-full text-center space-y-2">
                  <div className="text-gray-400 text-xs font-bold uppercase tracking-wider mb-2 mt-4 border-b border-gray-100 pb-1">{item.name}</div>
                  {item.link.map((sub) => (
                    sub === hrNova ? (
                      <HRNovaCard key={sub.name} onNavigate={toggleMenu} />
                    ) : isExternalLink(sub.path) ? (
                      <a
                        key={sub.name}
                        href={sub.path}
                        onClick={toggleMenu}
                        className="block w-full text-center py-2 text-base font-medium transition rounded-lg text-gray-600 hover:text-blue-600 hover:bg-gray-50"
                      >
                        {sub.name}
                      </a>
                    ) : (
                      <NavLink
                        key={sub.name}
                        to={sub.path}
                        onClick={toggleMenu}
                        className={({ isActive }) =>
                          `block w-full text-center py-2 text-base font-medium transition rounded-lg
                        ${isActive
                            ? "text-blue-700 bg-blue-50"
                            : "text-gray-600 hover:text-blue-600 hover:bg-gray-50"
                          }`
                        }
                      >
                        {sub.name}
                      </NavLink>
                    )
                  ))}
                </div>
              )
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
