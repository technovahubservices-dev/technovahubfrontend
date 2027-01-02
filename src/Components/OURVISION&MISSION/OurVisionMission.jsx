
import React, { useEffect } from "react";
import {
  Eye,
  Rocket,
  BrainCircuit,
  Target,
  Network,
  TrendingUp,
} from "lucide-react";
import Title from "../Title";
import AOS from "aos";
import "aos/dist/aos.css";

const features = [
  {
    number: "01",
    icon: BrainCircuit,
    title: "AI Driven Thinking",
    description:
      "Identify opportunities where AI can reduce repetitive work and support better decisions.",
  },
  {
    number: "02",
    icon: Target,
    title: "Business First Solutions",
    description:
      "Start with the process, people and outcomes rather than technology for its own sake.",
  },
  {
    number: "03",
    icon: Network,
    title: "Connected Digital Systems",
    description:
      "Bring customer, employee, operational and business information into useful workflows.",
  },
  {
    number: "04",
    icon: TrendingUp,
    title: "Practical Enablement",
    description:
      "Support adoption through implementation, guidance, training and continuous improvement.",
  },
];

const handleCardMove = (event) => {
  if (
    event.pointerType !== "mouse" ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) return;

  const card = event.currentTarget;
  const rect = card.getBoundingClientRect();

  const x = event.clientX - rect.left;
  const y = event.clientY - rect.top;

  const rotateX = (0.5 - y / rect.height) * 10;
  const rotateY = (x / rect.width - 0.5) * 10;

  card.style.setProperty("--mouse-x", `${x}px`);
  card.style.setProperty("--mouse-y", `${y}px`);
  card.style.setProperty("--rotate-x", `${rotateX}deg`);
  card.style.setProperty("--rotate-y", `${rotateY}deg`);
};

const resetCard = (event) => {
  const card = event.currentTarget;

  card.style.setProperty("--rotate-x", "0deg");
  card.style.setProperty("--rotate-y", "0deg");
};

const VisionMission = () => {
  useEffect(() => {
    AOS.init({
      duration: 850,
      offset: 50,
      once: true,
      easing: "ease-out-cubic",
      disable: () =>
        window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    });
  }, []);

  return (
    <section className="tn-about relative isolate overflow-hidden bg-white py-10 md:py-14">

      <style>{`
        @keyframes tnWaveFlow {
          from {
            stroke-dashoffset: 1000;
          }
          to {
            stroke-dashoffset: 0;
          }
        }

        @keyframes tnWaveDrift {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-24px);
          }
        }

        @keyframes tnAmbientGlow {
          0%, 100% {
            transform: translate(0, 0) scale(1);
            opacity: 0.4;
          }
          50% {
            transform: translate(25px, -20px) scale(1.12);
            opacity: 0.7;
          }
        }

        @keyframes tnIconFloat {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-6px);
          }
        }

        @keyframes tnConnectorFlow {
          from {
            transform: translateX(-100%);
          }
          to {
            transform: translateX(350%);
          }
        }

        @keyframes tnBorderFlow {
          0% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
          100% {
            background-position: 0% 50%;
          }
        }

        .tn-about {
          background:
            radial-gradient(
              ellipse at 0% 15%,
              rgba(219, 234, 254, 0.75),
              transparent 45%
            ),
            radial-gradient(
              ellipse at 100% 80%,
              rgba(207, 250, 254, 0.65),
              transparent 45%
            ),
            #ffffff;
        }

        .tn-energy-waves {
          animation: tnWaveDrift 12s ease-in-out infinite;
        }

        .tn-energy-line {
          stroke-dasharray: 200 800;
          animation: tnWaveFlow 12s linear infinite;
        }

        .tn-ambient-glow {
          animation: tnAmbientGlow 10s ease-in-out infinite;
        }

        .tn-floating-icon {
          animation: tnIconFloat 4s ease-in-out infinite;
        }

        .tn-card {
          --rotate-x: 0deg;
          --rotate-y: 0deg;
          --mouse-x: 50%;
          --mouse-y: 50%;

          position: relative;
          isolation: isolate;
          overflow: hidden;

          background: rgba(255, 255, 255, 0.88);
          border: 1px solid rgba(147, 197, 253, 0.45);

          transform:
            perspective(1000px)
            rotateX(var(--rotate-x))
            rotateY(var(--rotate-y));

          box-shadow: 0 12px 35px rgba(37, 99, 235, 0.07);

          transition:
            transform 0.2s ease-out,
            box-shadow 0.35s ease,
            border-color 0.35s ease;
        }

        .tn-card::before {
          content: "";
          position: absolute;
          inset: 0;
          z-index: -1;
          pointer-events: none;

          background: radial-gradient(
            240px circle at var(--mouse-x) var(--mouse-y),
            rgba(59, 130, 246, 0.16),
            transparent 75%
          );

          opacity: 0;
          transition: opacity 0.35s ease;
        }

        .tn-connector-light {
          animation: tnConnectorFlow 4s linear infinite;
        }

        .tn-glass-border {
          padding: 1px;
          border-radius: 25px;

          background: linear-gradient(
            120deg,
            rgba(191, 219, 254, 0.5),
            rgba(56, 189, 248, 0.7),
            rgba(255, 255, 255, 0.9),
            rgba(96, 165, 250, 0.5)
          );

          background-size: 300% 300%;
          animation: tnBorderFlow 7s ease infinite;
        }

        @media (hover: hover) and (pointer: fine) {
          .tn-card:hover {
            border-color: #60a5fa;
            box-shadow:
              0 25px 55px rgba(37, 99, 235, 0.15),
              0 0 25px rgba(56, 189, 248, 0.1);

            transform:
              perspective(1000px)
              translateY(-7px)
              rotateX(var(--rotate-x))
              rotateY(var(--rotate-y));
          }

          .tn-card:hover::before {
            opacity: 1;
          }
        }

        @media (max-width: 767px) {
          .tn-energy-waves {
            opacity: 0.45;
          }

          .tn-card {
            transform: none;
          }

          .tn-floating-icon {
            animation-duration: 6s;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .tn-about *,
          .tn-about *::before,
          .tn-about *::after {
            animation: none !important;
            transition: none !important;
          }

          .tn-card,
          .tn-card:hover {
            transform: none !important;
          }
        }
      `}</style>

      {/* CINEMATIC BACKGROUND */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="tn-ambient-glow absolute -left-40 top-0 h-[420px] w-[420px] rounded-full bg-blue-200/50 blur-3xl" />

        <div
          className="tn-ambient-glow absolute -right-40 bottom-0 h-[500px] w-[500px] rounded-full bg-cyan-200/50 blur-3xl"
          style={{ animationDelay: "-5s" }}
        />

        {/* TECHNOLOGY GRID */}

        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              "linear-gradient(#2563eb 1px, transparent 1px), linear-gradient(90deg, #2563eb 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />

        {/* ANIMATED ENERGY WAVES */}

        <svg
          className="tn-energy-waves absolute right-0 top-0 h-full w-full"
          viewBox="0 0 1440 1100"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
        >
          <defs>
            <linearGradient
              id="tnEnergyGradient"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#dbeafe" />
              <stop offset="50%" stopColor="#60a5fa" />
              <stop offset="100%" stopColor="#22d3ee" />
            </linearGradient>
          </defs>

          {Array.from({ length: 16 }, (_, index) => (
            <g key={index}>
              <path
                d={`
                  M ${-220 + index * 12} ${650 + index * 15}
                  C 250 ${300 + index * 12},
                    500 ${1100 + index * 8},
                    920 ${680 + index * 12}
                  S 1400 ${200 + index * 18},
                    1660 ${-100 + index * 12}
                `}
                stroke="url(#tnEnergyGradient)"
                strokeWidth="1.2"
                opacity="0.16"
              />

              <path
                className="tn-energy-line"
                d={`
                  M ${-220 + index * 12} ${650 + index * 15}
                  C 250 ${300 + index * 12},
                    500 ${1100 + index * 8},
                    920 ${680 + index * 12}
                  S 1400 ${200 + index * 18},
                    1660 ${-100 + index * 12}
                `}
                stroke="url(#tnEnergyGradient)"
                strokeWidth="1.6"
                opacity="0.3"
                style={{
                  animationDelay: `${index * -0.65}s`,
                }}
              />
            </g>
          ))}
        </svg>
      </div>

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">

        {/* ABOUT TECHNOVAHUB */}

        <div className="mx-auto max-w-5xl text-center">

          <div
            data-aos="fade-up"
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/90 px-4 py-2 shadow-sm"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute h-full w-full animate-ping rounded-full bg-blue-400 opacity-60" />
              <span className="relative h-2 w-2 rounded-full bg-blue-600" />
            </span>

            <span className="text-[10px] font-bold tracking-[0.22em] text-blue-700 sm:text-xs">
              WHO WE ARE
            </span>
          </div>

          <h2
            data-aos="fade-up"
            data-aos-delay="100"
            className="text-3xl font-bold leading-tight tracking-tight text-slate-900 sm:text-4xl md:text-5xl"
          >
            About{" "}
            <span className="bg-gradient-to-r from-blue-700 via-blue-500 to-cyan-500 bg-clip-text text-transparent">
              TechnovaHub
            </span>
          </h2>

          <p
            data-aos="fade-up"
            data-aos-delay="150"
            className="mx-auto mt-5 max-w-3xl text-base font-medium leading-relaxed text-blue-800 md:text-xl"
          >
            Technology should make business simpler,
            not more complicated.
          </p>

          <div className="mx-auto my-6 h-[3px] w-16 rounded-full bg-gradient-to-r from-blue-600 to-cyan-400" />

          <p
            data-aos="fade-up"
            data-aos-delay="200"
            className="mx-auto max-w-5xl text-sm leading-[1.9] text-slate-600 sm:text-base md:text-lg"
          >
            TechnovaHub is an AI and digital solutions company focused
            on helping businesses modernise operations, improve
            productivity and create better customer and employee
            experiences. We work with organisations to understand
            real world challenges and shape technology solutions around
            their goals. Our approach combines business understanding,
            software development, automation and data driven thinking.
            From a focused workflow improvement to a connected digital
            platform, we aim to make technology accessible, meaningful
            and impactful.
          </p>

        </div>

        {/* WHAT WE BRING */}

       <div className="mt-8 md:mt-12">

          <div
            data-aos="fade-up"
          className="mb-6 text-center md:mb-8"
          >
            <span className="text-[10px] font-bold tracking-[0.25em] text-blue-600 sm:text-xs">
              OUR APPROACH
            </span>

            <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">
              What We{" "}
              <span className="bg-gradient-to-r from-blue-700 to-cyan-500 bg-clip-text text-transparent">
                Bring
              </span>
            </h2>

            <div className="mx-auto mt-4 h-[3px] w-14 rounded-full bg-gradient-to-r from-blue-600 to-cyan-400" />
          </div>

          <div className="relative">

            {/* FLOWING CONNECTION BETWEEN CARDS */}

            <div
              aria-hidden="true"
              className="absolute left-[8%] right-[8%] top-1/2 hidden h-[2px] overflow-hidden bg-blue-200 lg:block"
            >
              <div className="tn-connector-light h-full w-1/3 bg-gradient-to-r from-transparent via-blue-500 to-transparent" />
            </div>

            <div className="relative grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">

              {features.map((feature, index) => {
                const Icon = feature.icon;

                return (
                  <div
                    key={feature.number}
                    data-aos="fade-up"
                    data-aos-delay={index * 100}
                    className="h-full min-w-0"
                  >
                    <article
                      onPointerMove={handleCardMove}
                      onPointerLeave={resetCard}
                      className="tn-card group flex h-full flex-col rounded-[22px] p-5 backdrop-blur-xl md:p-6"
                    >

                      <div className="mb-6 flex items-center justify-between">

                        <div
                          className="tn-floating-icon flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-cyan-400 shadow-lg shadow-blue-200"
                          style={{
                            animationDelay: `${index * 0.6}s`,
                          }}
                        >
                          <Icon
                            size={27}
                            strokeWidth={1.8}
                            className="text-white"
                          />
                        </div>

                        <span className="text-3xl font-bold text-blue-100 transition-colors duration-300 group-hover:text-blue-300">
                          {feature.number}
                        </span>

                      </div>

                      <h3 className="mb-3 text-lg font-bold leading-snug text-slate-900 transition-colors group-hover:text-blue-700">
                        {feature.title}
                      </h3>

                      <p className="flex-1 text-sm leading-relaxed text-slate-600 md:text-[15px]">
                        {feature.description}
                      </p>

                      <div className="mt-7 h-[3px] w-10 rounded-full bg-gradient-to-r from-blue-600 to-cyan-400 transition-all duration-500 group-hover:w-full" />

                    </article>
                  </div>
                );
              })}

            </div>
          </div>
        </div>

        {/* VISION AND MISSION */}

        <div className="mx-auto mt-10 max-w-5xl text-center md:mt-12">

          <div data-aos="fade-up">
            <Title text="OUR VISION & MISSION" />
          </div>

         <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6">

            {/* VISION */}

            <div
              data-aos="fade-up"
              className="tn-glass-border h-full"
            >
              <article
                onPointerMove={handleCardMove}
                onPointerLeave={resetCard}
                className="tn-card h-full rounded-[24px] p-6 text-left backdrop-blur-xl md:p-10"
              >

                <div className="mb-5 flex items-center gap-4">

                  <div className="tn-floating-icon shrink-0 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-400 p-4 shadow-md shadow-blue-200">
                    <Eye className="h-7 w-7 text-white" />
                  </div>

                  <h2 className="text-2xl font-semibold text-blue-700 md:text-3xl">
                    Vision
                  </h2>

                </div>

                <p className="text-sm leading-relaxed text-gray-700 md:text-lg">
                  To be a globally trusted technology partner driving
                  innovation, automation and digital transformation
                  across industries.
                </p>

              </article>
            </div>

            {/* MISSION */}

            <div
              data-aos="fade-up"
              data-aos-delay="100"
              className="tn-glass-border h-full"
              style={{ animationDelay: "-3s" }}
            >
              <article
                onPointerMove={handleCardMove}
                onPointerLeave={resetCard}
                className="tn-card h-full rounded-[24px] p-6 text-left backdrop-blur-xl md:p-10"
              >

                <div className="mb-5 flex items-center gap-4">

                  <div
                    className="tn-floating-icon shrink-0 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-500 p-4 shadow-md shadow-blue-200"
                    style={{ animationDelay: "-2s" }}
                  >
                    <Rocket className="h-7 w-7 text-white" />
                  </div>

                  <h2 className="text-2xl font-semibold text-blue-700 md:text-3xl">
                    Mission
                  </h2>

                </div>

                <p className="text-sm leading-relaxed text-gray-700 md:text-lg">
                  Our mission is to empower businesses with smart
                  automation and innovative IT solutions that drive
                  growth, improve efficiency and enhance customer
                  experiences.
                </p>

              </article>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default VisionMission;
