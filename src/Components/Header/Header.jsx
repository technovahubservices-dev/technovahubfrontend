
import React, { useState, useEffect, useRef } from "react";
import { Menu, X, ChevronDown, ArrowUpRight } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import logo from "../../assets/images/logoremove.png";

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
      { name: "GMBot AI", path: "/gmbot/", fullDocument: true },
      { name: "TechNovaLens", path: "https://technovalens-landingpage.vercel.app/" },
      { name: "HRNova", path: "https://hrnova-landing.vercel.app/" },
      { name: "NEXORA", path: "https://nexoro-landing.vercel.app/" },
    ],
  },
  {
    name: "EVENTS",
    link: [
      { name: "Gallery", path: "/gallery" },
      { name: "7 Day AI Challenge", path: "/7Days-AI-innovation" },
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
  const navRef = useRef(null);

  const isExternal = (path) => /^https?:\/\//i.test(path);
  const isDocumentNavigation = (sub) => isExternal(sub.path) || sub.fullDocument;

  const isActive = (path) =>
    path === "/"
      ? location.pathname === "/"
      : location.pathname === path ||
        location.pathname.startsWith(`${path}/`);

  const isItemActive = (item) =>
    item.path
      ? isActive(item.path)
      : item.link?.some(
          (sub) => !isExternal(sub.path) && isActive(sub.path)
        );

  const closeMenu = () => {
    setIsOpen(false);
    setOpenDropdown(null);
  };

  const toggleDropdown = (name) => {
    setOpenDropdown((prev) => (prev === name ? null : name));
  };

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 30);

    handleScroll();

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    closeMenu();
  }, [location.pathname]);

  useEffect(() => {
    const handleOutside = (event) => {
      if (navRef.current && !navRef.current.contains(event.target)) {
        closeMenu();
      }
    };

    const handleEscape = (event) => {
      if (event.key === "Escape") closeMenu();
    };

    document.addEventListener("pointerdown", handleOutside);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("pointerdown", handleOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const desktopClasses = (active) =>
    `relative inline-flex items-center justify-center gap-1.5
     whitespace-nowrap rounded-full px-3 xl:px-4 py-2.5
     text-[11px] xl:text-[12px] font-semibold tracking-wide
     transition-all duration-300
     focus-visible:outline-none focus-visible:ring-2
     focus-visible:ring-blue-500
     ${
       active
         ? "bg-gradient-to-r from-blue-600 to-blue-500 text-white shadow-[0_4px_18px_rgba(37,99,235,0.30)]"
         : "text-slate-700 hover:bg-blue-50 hover:text-blue-600 hover:-translate-y-0.5"
     }`;

  const renderSubLink = (sub, mobile = false) => {
    const classes = `
      group flex items-center justify-between gap-3
      rounded-xl px-4 py-3 text-sm font-medium
      transition-all duration-200
      ${
        !isDocumentNavigation(sub) && isActive(sub.path)
          ? "bg-blue-50 text-blue-600"
          : "text-slate-600 hover:bg-blue-50 hover:text-blue-600"
      }
      ${mobile ? "w-full" : ""}
    `;

    const content = (
      <>
        <span>{sub.name}</span>
        <ArrowUpRight
          size={15}
          className="shrink-0 opacity-40 transition-all
                     group-hover:opacity-100
                     group-hover:translate-x-0.5
                     group-hover:-translate-y-0.5"
        />
      </>
    );

    return isDocumentNavigation(sub) ? (
      <a
        key={sub.name}
        href={sub.path}
        onClick={closeMenu}
        className={classes}
      >
        {content}
      </a>
    ) : (
      <Link
        key={sub.name}
        to={sub.path}
        onClick={closeMenu}
        className={classes}
      >
        {content}
      </Link>
    );
  };

  return (
    <nav
      ref={navRef}
      aria-label="Main navigation"
      className="fixed inset-x-0 top-0 z-50 px-3 sm:px-5 lg:px-8"
    >
      <div
        className={`
          relative mx-auto max-w-7xl
          rounded-[22px] lg:rounded-full
          border border-white/80
          backdrop-blur-xl
          transition-all duration-500
          ${
            isScrolled
              ? "mt-2 bg-white/95 shadow-[0_8px_35px_rgba(15,23,42,0.12)]"
              : "mt-3 lg:mt-5 bg-white/80 shadow-[0_8px_40px_rgba(37,99,235,0.08)]"
          }
        `}
      >
        <div
          className="flex h-[64px] lg:h-[74px]
                     items-center justify-between
                     px-4 sm:px-5 lg:px-6"
        >
          {/* LOGO */}
          <Link
            to="/"
            onClick={closeMenu}
            className="shrink-0 transition-transform duration-300 hover:scale-105"
          >
            <img
              src={logo}
              alt="TechnovaHub"
              className="h-[52px] lg:h-[62px] w-auto object-contain"
            />
          </Link>

          {/* DESKTOP NAVIGATION */}
          <div className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navItems.map((item) => (
              <div key={item.name} className="relative">
                {item.path ? (
                  <Link
                    to={item.path}
                    onClick={closeMenu}
                    aria-current={isActive(item.path) ? "page" : undefined}
                    className={desktopClasses(isItemActive(item))}
                  >
                    {item.name}
                  </Link>
                ) : (
                  <button
                    type="button"
                    onClick={() => toggleDropdown(item.name)}
                    aria-expanded={openDropdown === item.name}
                    className={desktopClasses(
                      isItemActive(item) || openDropdown === item.name
                    )}
                  >
                    {item.name}

                    <ChevronDown
                      size={13}
                      className={`transition-transform duration-300 ${
                        openDropdown === item.name ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                )}

                {/* DESKTOP DROPDOWN */}
                {item.link && (
                  <div
                    className={`
                      absolute top-full left-1/2
                      mt-4 w-[250px] -translate-x-1/2
                      rounded-2xl border border-slate-100
                      bg-white/95 backdrop-blur-xl p-2
                      shadow-[0_15px_50px_rgba(15,23,42,0.14)]
                      origin-top transition-all duration-300
                      ${
                        openDropdown === item.name
                          ? "visible opacity-100 translate-y-0 scale-100"
                          : "invisible opacity-0 -translate-y-2 scale-95 pointer-events-none"
                      }
                    `}
                  >
                    <div className="px-4 py-2 text-[10px] font-bold tracking-[0.2em] text-blue-500">
                      EXPLORE {item.name}
                    </div>

                    {item.link.map((sub) => renderSubLink(sub))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* MOBILE MENU BUTTON */}
          <button
            type="button"
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
            onClick={() => {
              setIsOpen((prev) => !prev);
              setOpenDropdown(null);
            }}
            className={`
              lg:hidden flex h-11 w-11 shrink-0
              items-center justify-center rounded-2xl
              transition-all duration-300
              ${
                isOpen
                  ? "bg-blue-600 text-white rotate-90"
                  : "bg-blue-50 text-blue-600 hover:bg-blue-100"
              }
            `}
          >
            {isOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* MOBILE NAVIGATION */}
        <div
          className={`
            lg:hidden absolute inset-x-0 top-full mt-3
            rounded-[24px] border border-white/90
            bg-white/95 backdrop-blur-2xl
            shadow-[0_20px_60px_rgba(15,23,42,0.15)]
            origin-top transition-all duration-300
            ${
              isOpen
                ? "visible opacity-100 translate-y-0 scale-100"
                : "invisible opacity-0 -translate-y-3 scale-95 pointer-events-none"
            }
          `}
        >
          <div
            className="max-h-[calc(100dvh-110px)]
                       overflow-y-auto overscroll-contain
                       p-4 space-y-2"
          >
            <div className="px-3 py-2 text-[10px] font-bold tracking-[0.25em] text-slate-400">
              NAVIGATION
            </div>

            {navItems.map((item) => (
              <div key={item.name}>
                {item.path ? (
                  <Link
                    to={item.path}
                    onClick={closeMenu}
                    aria-current={isActive(item.path) ? "page" : undefined}
                    className={`
                      flex items-center justify-between
                      rounded-2xl px-4 py-3.5
                      text-sm font-semibold
                      transition-all duration-300
                      ${
                        isItemActive(item)
                          ? "bg-gradient-to-r from-blue-600 to-blue-500 text-white shadow-lg shadow-blue-200"
                          : "bg-slate-50 text-slate-700 hover:bg-blue-50 hover:text-blue-600"
                      }
                    `}
                  >
                    {item.name}
                    <ArrowUpRight size={16} />
                  </Link>
                ) : (
                  <>
                    <button
                      type="button"
                      onClick={() => toggleDropdown(item.name)}
                      aria-expanded={openDropdown === item.name}
                      className={`
                        flex w-full items-center justify-between
                        rounded-2xl px-4 py-3.5
                        text-sm font-semibold
                        transition-all duration-300
                        ${
                          openDropdown === item.name || isItemActive(item)
                            ? "bg-blue-600 text-white shadow-md shadow-blue-200"
                            : "bg-slate-50 text-slate-700"
                        }
                      `}
                    >
                      {item.name}

                      <ChevronDown
                        size={17}
                        className={`transition-transform duration-300 ${
                          openDropdown === item.name ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    <div
                      className={`grid transition-all duration-300 ${
                        openDropdown === item.name
                          ? "grid-rows-[1fr] opacity-100"
                          : "grid-rows-[0fr] opacity-0 invisible"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="ml-4 mt-2 mb-2 border-l-2 border-blue-100 pl-2">
                          {item.link.map((sub) =>
                            renderSubLink(sub, true)
                          )}
                        </div>
                      </div>
                    </div>
                  </>
                )}
              </div>
            ))}

            <div className="pt-4 pb-1 text-center text-[10px] font-medium tracking-[0.2em] text-slate-400">
              INNOVATE WITH TECHNOVAHUB
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
