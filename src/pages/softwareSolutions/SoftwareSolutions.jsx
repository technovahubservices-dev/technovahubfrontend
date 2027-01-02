
import React from "react";
import {
  BrainCircuit,
  Workflow,
  Code2,
  Cloud,
  ShieldCheck,
  MessageCircle,
  Instagram,
  Mail,
  Users,
  Layers,
  Contact,
  Database,
  Smartphone,
  BarChart3,
  GraduationCap,
} from "lucide-react";

const services = [
  {
    icon: BrainCircuit,
    title: "Generative AI Solutions",
    description:
      "Develop AI assistants, intelligent agents, knowledge assistants and prompt based workflows to simplify operations and support smarter business decisions.",
  },
  {
    icon: Workflow,
    title: "Business Process Automation",
    description:
      "Automate business workflows, task routing, notifications, approvals and follow ups to reduce repetitive work and improve operational efficiency.",
  },
  {
    icon: Code2,
    title: "Custom Software Development",
    description:
      "We deliver tailored software solutions to solve your specific business problems.",
  },
  {
    icon: Cloud,
    title: "Cloud Integration",
    description:
      "Empower your business with scalable and secure cloud based applications integrated into your workflow.",
  },
  {
    icon: ShieldCheck,
    title: "Secure Application Development",
    description:
      "Build software with strong security principles and the latest best practices for peace of mind and compliance.",
  },
  {
    icon: MessageCircle,
    title: "WhatsApp Automation",
    description:
      "Streamline customer communication with automated WhatsApp messaging, reminders and real time updates to improve engagement.",
  },
  {
    icon: Instagram,
    title: "Instagram Automation",
    description:
      "Grow your online presence with automated posting, audience interaction and insights to save time and boost reach.",
  },
  {
    icon: Mail,
    title: "Email Automation",
    description:
      "Automate your email campaigns with personalised messages, scheduling and analytics to drive conversions and customer loyalty.",
  },
  {
    icon: Users,
    title: "HR and Workforce Technology",
    description:
      "Manage employee information, attendance, performance and workforce processes with intelligent HRMS and employee tracking solutions.",
  },
  {
    icon: Layers,
    title: "SaaS Development",
    description:
      "Build scalable software as a service platforms with secure architecture, subscription workflows and cloud ready performance for long term growth.",
  },
  {
    icon: Contact,
    title: "CRM Development",
    description:
      "Develop custom CRM systems to manage leads, customer interactions and sales pipelines in one place for better engagement and faster conversions.",
  },
  {
    icon: Database,
    title: "Database Development",
    description:
      "Design and optimise reliable database solutions with strong data modelling, fast queries and secure storage to support business critical operations.",
  },
  {
    icon: Smartphone,
    title: "Mobile App Development",
    description:
      "Create high performance mobile applications with intuitive user experiences, cross platform compatibility and seamless backend integration.",
  },
  {
    icon: BarChart3,
    title: "BI App Development",
    description:
      "Build business intelligence applications that transform raw data into interactive dashboards, actionable insights and informed strategic decisions.",
  },
  {
    icon: GraduationCap,
    title: "Technology Training & Enablement",
    description:
      "Empower teams through AI awareness sessions, hands on workshops, role based learning and technology adoption support.",
  },
];

const handlePointerMove = (event) => {
  if (event.pointerType !== "mouse") return;

  const card = event.currentTarget;
  const rect = card.getBoundingClientRect();

  card.style.setProperty(
    "--spot-x",
    `${event.clientX - rect.left}px`
  );

  card.style.setProperty(
    "--spot-y",
    `${event.clientY - rect.top}px`
  );
};

const SoftwareSolutions = () => {
  return (
    <section className="tn-services relative isolate overflow-hidden py-10 md:py-16">

      <style>{`
        .tn-services {
          background:
            radial-gradient(
              ellipse at 0% 20%,
              rgba(219, 234, 254, 0.85),
              transparent 45%
            ),
            radial-gradient(
              ellipse at 100% 70%,
              rgba(207, 250, 254, 0.65),
              transparent 45%
            ),
            #ffffff;
        }

        @keyframes tnServiceFlow {
          from {
            stroke-dashoffset: 1000;
          }
          to {
            stroke-dashoffset: 0;
          }
        }

        @keyframes tnServiceFloat {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-5px);
          }
        }

        @keyframes tnServiceAmbient {
          0%, 100% {
            transform: translate(0, 0);
          }
          50% {
            transform: translate(35px, -25px);
          }
        }

        @keyframes tnServiceReveal {
          from {
            opacity: 0;
            transform: translateY(15px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .tn-service-wave {
          stroke-dasharray: 180 820;
          animation: tnServiceFlow 12s linear infinite;
        }

        .tn-service-ambient {
          animation: tnServiceAmbient 12s ease-in-out infinite;
        }

        .tn-service-reveal {
          animation: tnServiceReveal 0.65s ease-out both;
        }

        .tn-service-card {
          --spot-x: 50%;
          --spot-y: 50%;

          position: relative;
          isolation: isolate;
          overflow: hidden;

          background: rgba(255, 255, 255, 0.92);
          border: 1px solid rgba(147, 197, 253, 0.4);

          box-shadow:
            0 5px 25px rgba(37, 99, 235, 0.05);

          transition:
            transform 0.35s ease,
            box-shadow 0.35s ease,
            border-color 0.35s ease;
        }

        .tn-service-card::before {
          content: "";
          position: absolute;
          inset: 0;
          z-index: -1;
          pointer-events: none;

          background: radial-gradient(
            250px circle at var(--spot-x) var(--spot-y),
            rgba(59, 130, 246, 0.15),
            transparent 75%
          );

          opacity: 0;
          transition: opacity 0.35s ease;
        }

        .tn-service-icon {
          transition:
            transform 0.35s ease,
            box-shadow 0.35s ease;
        }

        .tn-service-line {
          width: 30px;
          height: 3px;
          border-radius: 10px;
          background: linear-gradient(
            90deg,
            #2563eb,
            #06b6d4
          );
          transition: width 0.5s ease;
        }

        @media (hover: hover) and (pointer: fine) {
          .tn-service-card:hover {
            transform: translateY(-5px);
            border-color: #60a5fa;

            box-shadow:
              0 18px 40px rgba(37, 99, 235, 0.13),
              0 0 20px rgba(56, 189, 248, 0.08);
          }

          .tn-service-card:hover::before {
            opacity: 1;
          }

          .tn-service-card:hover .tn-service-icon {
            animation: tnServiceFloat 2s ease-in-out infinite;
            box-shadow: 0 8px 20px rgba(37, 99, 235, 0.25);
          }

          .tn-service-card:hover .tn-service-line {
            width: 100%;
          }
        }

        @media (max-width: 639px) {
          .tn-service-card {
            border-radius: 18px;
          }

          .tn-service-background {
            opacity: 0.5;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .tn-services *,
          .tn-services *::before,
          .tn-services *::after {
            animation: none !important;
            transition: none !important;
          }

          .tn-service-card:hover {
            transform: none;
          }
        }
      `}</style>

      {/* ANIMATED TECHNOLOGY BACKGROUND */}

      <div
        aria-hidden="true"
        className="tn-service-background pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="tn-service-ambient absolute -left-40 top-0 h-[400px] w-[400px] rounded-full bg-blue-200/40 blur-3xl" />

        <div
          className="tn-service-ambient absolute -right-40 bottom-0 h-[500px] w-[500px] rounded-full bg-cyan-200/40 blur-3xl"
          style={{ animationDelay: "-6s" }}
        />

        {/* TECHNOLOGY GRID */}

        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              "linear-gradient(#2563eb 1px, transparent 1px), linear-gradient(90deg, #2563eb 1px, transparent 1px)",
            backgroundSize: "55px 55px",
          }}
        />

        {/* FLOWING ENERGY LINES */}

        <svg
          className="absolute inset-0 h-full w-full"
          viewBox="0 0 1440 1200"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
        >
          <defs>
            <linearGradient
              id="tnServiceGradient"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#bfdbfe" />
              <stop offset="50%" stopColor="#60a5fa" />
              <stop offset="100%" stopColor="#22d3ee" />
            </linearGradient>
          </defs>

          {Array.from({ length: 12 }, (_, index) => {
            const path = `
              M -150 ${300 + index * 18}
              C 350 ${-50 + index * 18},
                600 ${950 + index * 18},
                1000 ${500 + index * 18}
              S 1350 ${150 + index * 18},
                1600 ${100 + index * 18}
            `;

            return (
              <g key={index}>
                <path
                  d={path}
                  stroke="url(#tnServiceGradient)"
                  strokeWidth="1"
                  opacity="0.15"
                />

                <path
                  d={path}
                  className="tn-service-wave"
                  stroke="url(#tnServiceGradient)"
                  strokeWidth="1.5"
                  opacity="0.35"
                  style={{
                    animationDelay: `${index * -0.8}s`,
                  }}
                />
              </g>
            );
          })}
        </svg>
      </div>

      {/* MAIN CONTENT */}

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">

        {/* SECTION HEADING */}

        <div className="tn-service-reveal mx-auto mb-8 max-w-3xl text-center md:mb-10">

          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/90 px-4 py-2 shadow-sm">

            <span className="relative flex h-2 w-2">
              <span className="absolute h-full w-full animate-ping rounded-full bg-blue-400 opacity-60" />
              <span className="relative h-2 w-2 rounded-full bg-blue-600" />
            </span>

            <span className="text-[10px] font-bold tracking-[0.22em] text-blue-700">
              WHAT WE DO
            </span>

          </div>

          <h2 className="text-3xl font-bold leading-tight tracking-tight text-slate-900 sm:text-4xl md:text-5xl">
            Our Solutions{" "}
            <span className="bg-gradient-to-r from-blue-700 via-blue-500 to-cyan-500 bg-clip-text text-transparent">
              & Services
            </span>
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-slate-600 md:text-base">
            A connected portfolio of services to address
            business and operational needs.
          </p>

          <div className="mx-auto mt-5 h-[3px] w-16 rounded-full bg-gradient-to-r from-blue-600 to-cyan-400" />

        </div>

        {/* SERVICE CARDS */}

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">

          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <div
                key={service.title}
                className="tn-service-reveal h-full min-w-0"
                style={{
                  animationDelay: `${Math.min(index, 5) * 80}ms`,
                }}
              >
                <article
                  onPointerMove={handlePointerMove}
                  className="tn-service-card group flex h-full flex-col rounded-[22px] p-5 md:p-6"
                >

                  {/* ICON AND NUMBER */}

                  <div className="mb-4 flex items-center justify-between">

                    <div className="tn-service-icon flex h-12 w-12 shrink-0 items-center justify-center rounded-[14px] bg-gradient-to-br from-blue-600 to-cyan-400 text-white shadow-md shadow-blue-200 md:h-14 md:w-14">

                      <Icon
                        size={25}
                        strokeWidth={1.8}
                        aria-hidden="true"
                      />

                    </div>

                    <span
                      aria-hidden="true"
                      className="text-2xl font-bold text-blue-200 transition-colors group-hover:text-blue-400"
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>

                  </div>

                  {/* TITLE */}

                  <h3 className="mb-2 text-base font-bold leading-snug text-slate-900 transition-colors group-hover:text-blue-700 md:text-lg">
                    {service.title}
                  </h3>

                  {/* DESCRIPTION */}

                  <p className="flex-1 text-sm leading-relaxed text-slate-600">
                    {service.description}
                  </p>

                  {/* ANIMATED ACCENT LINE */}

                  <div className="mt-5">
                    <div className="tn-service-line" />
                  </div>

                </article>
              </div>
            );
          })}

        </div>
      </div>
    </section>
  );
};

export default SoftwareSolutions;
