
import React from "react";

import tcs from "../assets/clients/lo1.jpg";
import hcl from "../assets/clients/lo2.png";
import infosys from "../assets/clients/lo3.png";
import cognizant from "../assets/clients/lo4.png";
import hexaware from "../assets/clients/lo5.png";
import wipro from "../assets/clients/lo6.png";

import technovaLogo from "../assets/images/logo.png";

// Display the approved 31-logo client list in the reference-image order.
const logoFiles = import.meta.glob(
  "../assets/clients/*.{png,jpg,jpeg,webp,svg,avif}",
  {
    eager: true,
    import: "default",
  }
);

const clientNames = {
  1: "MRF",
  2: "TVS",
  3: "EATON",
  4: "Rane",
  5: "Steril-Gene",
  6: "Foseco",
  7: "L&T",
  8: "TEK",
  9: "Poclain Hydraulics",
  11: "Solara",
  13: "Accent Pharma",
  14: "Sumangala",
  15: "Teleflex",
};

const clients = Object.entries(logoFiles)
  .filter(([path]) =>
    /\/logo\d+\.(png|jpg|jpeg|webp|svg|avif)$/i.test(path)
  )
  .map(([path, src]) => {
    const id = Number(path.match(/logo(\d+)\./i)[1]);

    return {
      id,
      src,
      alt: clientNames[id] || `Client logo ${id}`,
    };
  })
  .filter((client) => client.id >= 21 && client.id <= 51)
  .sort((a, b) => a.id - b.id);

const experts = [
  { id: 1, src: tcs, alt: "TCS" },
  { id: 2, src: hcl, alt: "HCL" },
  { id: 3, src: infosys, alt: "Infosys" },
  { id: 4, src: cognizant, alt: "Cognizant" },
  { id: 5, src: hexaware, alt: "Hexaware" },
  { id: 6, src: wipro, alt: "Wipro" },
];

const handlePointerMove = (event) => {
  if (
    event.pointerType !== "mouse" ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) return;

  const card = event.currentTarget;
  const rect = card.getBoundingClientRect();

  const x = event.clientX - rect.left;
  const y = event.clientY - rect.top;

  card.style.setProperty("--mx", `${x}px`);
  card.style.setProperty("--my", `${y}px`);

  card.style.setProperty(
    "--rx",
    `${(0.5 - y / rect.height) * 10}deg`
  );

  card.style.setProperty(
    "--ry",
    `${(x / rect.width - 0.5) * 10}deg`
  );
};

const resetCard = (event) => {
  const card = event.currentTarget;

  card.style.setProperty("--rx", "0deg");
  card.style.setProperty("--ry", "0deg");
};

const Clients = () => {
  const [ribbonPaused, setRibbonPaused] = React.useState(false);

  return (
    <section className="relative overflow-hidden">

      <style>{`
        /* CLIENT ECOSYSTEM BACKGROUND */

        .tn-client-ecosystem {
          position: relative;
          isolation: isolate;
          overflow: hidden;
          background:
            radial-gradient(
              ellipse at 50% 30%,
              rgba(219, 234, 254, 0.85),
              transparent 55%
            ),
            radial-gradient(
              ellipse at 100% 90%,
              rgba(207, 250, 254, 0.55),
              transparent 45%
            ),
            #ffffff;
        }

        .tn-client-grid-background {
          position: absolute;
          inset: 0;
          z-index: -1;
          pointer-events: none;
          background-image:
            linear-gradient(
              rgba(37, 99, 235, 0.035) 1px,
              transparent 1px
            ),
            linear-gradient(
              90deg,
              rgba(37, 99, 235, 0.035) 1px,
              transparent 1px
            );
          background-size: 45px 45px;
        }

        /* CENTRAL LOGO */

        .tn-client-hub {
          position: relative;
          width: 118px;
          height: 118px;
          margin: auto;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 50%;
          background: white;
          border: 1px solid #bfdbfe;
          box-shadow:
            0 0 30px rgba(59, 130, 246, 0.15),
            0 10px 30px rgba(37, 99, 235, 0.08);
          animation: tnHubFloat 5s ease-in-out infinite;
        }

        .tn-client-hub::before,
        .tn-client-hub::after {
          content: "";
          position: absolute;
          border-radius: 50%;
          pointer-events: none;
        }

        .tn-client-hub::before {
          inset: -10px;
          border: 1px dashed #93c5fd;
          animation: tnOrbitRotate 20s linear infinite;
        }

        .tn-client-hub::after {
          inset: -20px;
          border: 1px solid rgba(96, 165, 250, 0.3);
          animation: tnHubPulse 3s ease-in-out infinite;
        }

        .tn-client-hub img {
          width: 82%;
          height: 82%;
          object-fit: contain;
          border-radius: 50%;
        }

        /* NETWORK CONNECTIONS */

        .tn-client-network {
          width: 100%;
          height: 85px;
          display: block;
          overflow: visible;
        }

        .tn-network-pulse {
          stroke-dasharray: 20 180;
          animation: tnNetworkFlow 3s linear infinite;
        }

        .tn-network-node {
          animation: tnNodePulse 2s ease-in-out infinite;
        }

        /* CLIENT LOGO GRID */

        .tn-client-logo-grid {
          display: grid;
          grid-template-columns: repeat(6, minmax(0, 1fr));
          gap: 16px;
        }

        .tn-client-logo-card {
          --mx: 50%;
          --my: 50%;
          --rx: 0deg;
          --ry: 0deg;

          position: relative;
          isolation: isolate;
          overflow: hidden;
          min-width: 0;
          height: 104px;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 18px;
          border: 1px solid rgba(147, 197, 253, 0.45);
          border-radius: 16px;
          background: rgba(255, 255, 255, 0.94);

          box-shadow:
            0 5px 20px rgba(37, 99, 235, 0.045);

          transform:
            perspective(800px)
            rotateX(var(--rx))
            rotateY(var(--ry));

          transition:
            transform 0.25s ease,
            box-shadow 0.35s ease,
            border-color 0.35s ease;
        }

        .tn-client-logo-card::before {
          content: "";
          position: absolute;
          inset: 0;
          z-index: -1;
          pointer-events: none;
          background: radial-gradient(
            140px circle at var(--mx) var(--my),
            rgba(96, 165, 250, 0.18),
            transparent 75%
          );
          opacity: 0;
          transition: opacity 0.3s ease;
        }

        .tn-client-logo-card img {
          width: 100%;
          height: 100%;
          max-width: 150px;
          max-height: 65px;
          object-fit: contain;
          transition: transform 0.35s ease;
        }

        .tn-client-logo-card::after {
          content: "";
          position: absolute;
          bottom: 0;
          left: 25%;
          width: 50%;
          height: 2px;
          background: linear-gradient(
            90deg,
            transparent,
            #38bdf8,
            transparent
          );
          opacity: 0.5;
          transition: opacity 0.3s ease;
        }

        @media (hover: hover) and (pointer: fine) {
          .tn-client-logo-card:hover {
            z-index: 2;
            border-color: #60a5fa;

            transform:
              perspective(800px)
              translateY(-5px)
              rotateX(var(--rx))
              rotateY(var(--ry));

            box-shadow:
              0 12px 30px rgba(37, 99, 235, 0.15),
              0 0 20px rgba(56, 189, 248, 0.12);
          }

          .tn-client-logo-card:hover::before {
            opacity: 1;
          }

          .tn-client-logo-card:hover img {
            transform: scale(1.08);
          }

          .tn-client-logo-card:hover::after {
            opacity: 1;
          }
        }

        /* ANIMATIONS */

        @keyframes tnHubFloat {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-5px);
          }
        }

        @keyframes tnOrbitRotate {
          to {
            transform: rotate(360deg);
          }
        }

        @keyframes tnHubPulse {
          0%, 100% {
            transform: scale(1);
            opacity: 0.4;
          }
          50% {
            transform: scale(1.08);
            opacity: 0.8;
          }
        }

        @keyframes tnNetworkFlow {
          from {
            stroke-dashoffset: 200;
          }
          to {
            stroke-dashoffset: 0;
          }
        }

        @keyframes tnNodePulse {
          0%, 100% {
            opacity: 0.4;
          }
          50% {
            opacity: 1;
          }
        }

        /* EXISTING INDUSTRIAL EXPERTS ANIMATION */

        @keyframes tnExpertsMarqueeRight {
          from {
            transform: translateX(-50%);
          }
          to {
            transform: translateX(0);
          }
        }

        .tn-experts-marquee {
          animation: tnExpertsMarqueeRight 25s linear infinite;
        }

        /* LAPTOP */

        @media (max-width: 1199px) {
          .tn-client-logo-grid {
            grid-template-columns:
              repeat(5, minmax(0, 1fr));
          }
        }

        /* TABLET */

        @media (max-width: 900px) {
          .tn-client-logo-grid {
            grid-template-columns:
              repeat(4, minmax(0, 1fr));
            gap: 12px;
          }

          .tn-client-logo-card {
            height: 92px;
            padding: 14px;
          }
        }

        /* MOBILE */

        @media (max-width: 640px) {
          .tn-client-logo-grid {
            grid-template-columns:
              repeat(3, minmax(0, 1fr));
            gap: 9px;
          }

          .tn-client-logo-card {
            height: 76px;
            border-radius: 11px;
            padding: 10px;
            transform: none;
          }

          .tn-client-logo-card img {
            max-height: 48px;
          }

          .tn-client-hub {
            width: 86px;
            height: 86px;
          }

          .tn-client-hub::before {
            inset: -7px;
          }

          .tn-client-hub::after {
            inset: -14px;
          }

          .tn-client-network {
            height: 55px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .tn-client-ecosystem *,
          .tn-client-ecosystem *::before,
          .tn-client-ecosystem *::after,
          .tn-experts-marquee {
            animation: none !important;
            transition: none !important;
          }

          .tn-client-logo-card,
          .tn-client-logo-card:hover {
            transform: none;
          }

          .tn-experts-window {
            overflow-x: auto;
          }
        }
          /* PREMIUM CLIENT ECOSYSTEM REFINEMENTS */

.tn-client-ecosystem {
  padding-top: 32px;
  padding-bottom: 32px;
}

.tn-client-hub {
  width: 100px;
  height: 100px;
}

.tn-client-hub img {
  width: 95%;
  height: 95%;
}

.tn-client-network {
  height: 65px;
}

.tn-client-logo-grid {
  position: relative;
  grid-template-columns: repeat(8, minmax(0, 1fr));
  gap: 12px;
}

.tn-client-logo-card {
  height: 94px;
  padding: 10px;
  border-radius: 12px;
  background: #ffffff;
}

.tn-client-logo-card img {
  width: 100%;
  height: 100%;
  max-width: 155px;
  max-height: 74px;
  object-fit: contain;
}

/* Animated energy glow */

.tn-client-logo-card::after {
  left: 0;
  width: 100%;
  height: 2px;
  background: linear-gradient(
    90deg,
    transparent,
    #93c5fd,
    #06b6d4,
    transparent
  );
  background-size: 200% 100%;
  animation: tnCardEnergy 4s linear infinite;
}

.tn-client-logo-card:nth-child(3n)::after {
  animation-delay: -1s;
}

.tn-client-logo-card:nth-child(3n + 1)::after {
  animation-delay: -2s;
}

@keyframes tnCardEnergy {
  from {
    background-position: 200% 0;
  }
  to {
    background-position: 0% 0;
  }
}

/* Laptop */
@media (max-width: 1199px) {
  .tn-client-logo-grid {
    grid-template-columns: repeat(6, minmax(0, 1fr));
  }
}

/* Tablet */
@media (max-width: 900px) {
  .tn-client-logo-grid {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }

  .tn-client-logo-card {
    height: 85px;
  }
}

/* Mobile */
@media (max-width: 640px) {
  .tn-client-logo-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 8px;
  }

  .tn-client-logo-card {
    height: 75px;
    padding: 7px;
  }

  .tn-client-logo-card img {
    max-height: 60px;
  }

  .tn-client-hub {
    width: 80px;
    height: 80px;
  }

  .tn-client-network {
    height: 45px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .tn-client-logo-card::after {
    animation: none;
  }
}
      
/* Floating glass ribbon */
.tn-expert-section { position:relative; isolation:isolate; overflow:hidden; padding:48px 0 32px; background:linear-gradient(180deg,#fff,#eef6ff,#fff); }
.tn-expert-heading { position:relative; z-index:2; text-align:center; padding:0 20px; }
.tn-ribbon-stage { position:relative; height:240px; display:flex; align-items:center; margin-top:12px; overflow:hidden; }
.tn-ribbon-waves { position:absolute; inset:0; width:100%; height:100%; pointer-events:none; }
.tn-ribbon-energy { stroke-dasharray:80 220; animation:tnRibbonEnergy 5s linear infinite; }
.tn-ribbon-track { position:relative; z-index:2; display:flex; width:max-content; flex:none; animation:tnRibbonScroll 28s linear infinite; }
.tn-ribbon-group { display:flex; align-items:center; flex:none; }
.tn-ribbon-item { flex:none; width:190px; padding:0 15px; box-sizing:border-box; animation:tnRibbonFloat 4s ease-in-out infinite; }
.tn-ribbon-card { position:relative; box-sizing:border-box; width:100%; height:112px; display:flex; align-items:center; justify-content:center; padding:14px; overflow:hidden; background:rgba(255,255,255,.94); backdrop-filter:blur(16px); border:1px solid #bfdbfe; border-radius:20px; box-shadow:0 12px 30px rgba(37,99,235,.12); transition:transform .3s,box-shadow .3s; }
.tn-ribbon-card img { display:block; width:100%; height:100%; max-height:80px; object-fit:contain; }
.tn-ribbon-card::after { content:""; position:absolute; bottom:0; left:15%; width:70%; height:2px; background:linear-gradient(90deg,transparent,#38bdf8,#2563eb,transparent); }
.tn-ribbon-fade-left,.tn-ribbon-fade-right { position:absolute; top:0; bottom:0; width:6%; z-index:4; pointer-events:none; }
.tn-ribbon-fade-left { left:0; background:linear-gradient(90deg,#f6faff,transparent); }
.tn-ribbon-fade-right { right:0; background:linear-gradient(270deg,#f6faff,transparent); }
.tn-ribbon-stage[data-paused="true"] .tn-ribbon-track,.tn-ribbon-stage[data-paused="true"] .tn-ribbon-item,.tn-ribbon-stage[data-paused="true"] .tn-ribbon-energy { animation-play-state:paused; }
@media (hover:hover) { .tn-ribbon-stage:hover .tn-ribbon-track,.tn-ribbon-stage:hover .tn-ribbon-item { animation-play-state:paused; } .tn-ribbon-card:hover { transform:scale(1.06); box-shadow:0 15px 35px rgba(37,99,235,.2); } }
@keyframes tnRibbonScroll { from { transform:translateX(0); } to { transform:translateX(-50%); } }
@keyframes tnRibbonFloat { 0%,100% { transform:translateY(-18px); } 50% { transform:translateY(18px); } }
@keyframes tnRibbonEnergy { from { stroke-dashoffset:600; } to { stroke-dashoffset:0; } }
@media(max-width:640px) { .tn-expert-section { padding:32px 0 24px; } .tn-ribbon-stage { height:170px; } .tn-ribbon-item { width:135px; padding:0 8px; } .tn-ribbon-card { height:85px; padding:10px; border-radius:14px; } .tn-ribbon-card img { max-height:60px; } }
@media(prefers-reduced-motion:reduce) { .tn-ribbon-track,.tn-ribbon-item,.tn-ribbon-energy { animation:none!important; } .tn-ribbon-stage { overflow-x:auto; } .tn-ribbon-group[aria-hidden="true"],.tn-ribbon-item[aria-hidden="true"] { display:none; } }

      `}</style>

      {/* CONNECTED CLIENT ECOSYSTEM */}

      <div className="tn-client-ecosystem py-10 md:py-14">

        <div className="tn-client-grid-background" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">

          {/* HEADING */}

          <div className="mx-auto max-w-3xl text-center">

            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/90 px-4 py-2 shadow-sm">

              <span className="relative flex h-2 w-2">
                <span className="absolute h-full w-full animate-ping rounded-full bg-blue-400 opacity-60" />
                <span className="relative h-2 w-2 rounded-full bg-blue-600" />
              </span>

              <span className="text-[10px] font-bold tracking-[0.22em] text-blue-700">
                BUILT ON TRUST
              </span>

            </div>

            <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl md:text-5xl">
              Our Valuable{" "}
              <span className="bg-gradient-to-r from-blue-700 via-blue-500 to-cyan-500 bg-clip-text text-transparent">
                Clients
              </span>
            </h2>

            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-slate-600 md:text-base">
              Trusted by global leaders who believe in
              innovation and precision.
            </p>

            <div className="mx-auto mt-4 h-[3px] w-14 rounded-full bg-gradient-to-r from-blue-600 to-cyan-400" />

          </div>

          {/* CENTRAL TECHNOVAHUB LOGO */}

          <div className="relative mt-6 md:mt-8">

            <div className="tn-client-hub">
              <img
                src={technovaLogo}
                alt="TechnovaHub"
              />
            </div>

            {/* NETWORK ENERGY CONNECTIONS */}

            <svg
              className="tn-client-network"
              viewBox="0 0 1200 85"
              preserveAspectRatio="none"
              fill="none"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="tnClientConnection">
                  <stop
                    offset="0%"
                    stopColor="#2563eb"
                  />
                  <stop
                    offset="100%"
                    stopColor="#22d3ee"
                  />
                </linearGradient>
              </defs>

              {Array.from({ length: 6 }, (_, i) => {
                const x = 100 + i * 200;

                const path = `
                  M 600 0
                  V 18
                  Q 600 32 ${x} 48
                  V 80
                `;

                return (
                  <g key={i}>

                    <path
                      d={path}
                      stroke="#93c5fd"
                      strokeWidth="1.3"
                      opacity="0.7"
                      vectorEffect="non-scaling-stroke"
                    />

                    <path
                      d={path}
                      className="tn-network-pulse"
                      stroke="url(#tnClientConnection)"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      vectorEffect="non-scaling-stroke"
                      style={{
                        animationDelay: `${i * -0.45}s`,
                      }}
                    />

                    <circle
                      cx={x}
                      cy="80"
                      r="3"
                      fill="#0ea5e9"
                      className="tn-network-node"
                      style={{
                        animationDelay: `${i * 0.25}s`,
                      }}
                    />

                  </g>
                );
              })}

            </svg>

          </div>

          {/* ALL CLIENT LOGOS */}

          <div className="tn-client-logo-grid">

            {clients.map((client) => (
              <div
                key={client.id}
                onPointerMove={handlePointerMove}
                onPointerLeave={resetCard}
                className="tn-client-logo-card"
              >
                <img
                  src={client.src}
                  alt={client.alt}
                  loading="lazy"
                  decoding="async"
                />
              </div>
            ))}

          </div>

          {/* NETWORK FOOTER */}

          <div className="mt-6 flex items-center justify-center gap-3 md:mt-8">

            <div className="h-px w-10 bg-gradient-to-r from-transparent to-blue-300 md:w-20" />

            <span className="text-center text-[10px] font-medium tracking-[0.15em] text-blue-600 sm:text-xs">
              CONNECTED THROUGH TECHNOLOGY
            </span>

            <div className="h-px w-10 bg-gradient-to-l from-transparent to-blue-300 md:w-20" />

          </div>

        </div>
      </div>

      
       
{/* INDUSTRIAL EXPERTS — FLOATING GLASS RIBBON */}

<div className="tn-expert-section">

  <div className="tn-expert-heading">

    <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white px-4 py-2 shadow-sm">

      <span className="h-2 w-2 rounded-full bg-blue-500" />

      <span className="text-[10px] font-bold tracking-[0.2em] text-blue-700">
        INDUSTRY EXPERTISE
      </span>

    </div>

    <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl md:text-5xl">

      Connect With{" "}

      <span className="bg-gradient-to-r from-blue-700 via-blue-500 to-cyan-500 bg-clip-text text-transparent">
        Industrial Experts
      </span>

    </h2>

    <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-slate-600 md:text-base">
      Collaborating with top industry pioneers shaping
      the future of technology.
    </p>

    <div className="mx-auto mt-4 h-[3px] w-14 rounded-full bg-gradient-to-r from-blue-600 to-cyan-400" />

  </div>

  {/* ANIMATED ENERGY RIBBON */}

  <div
    className="tn-ribbon-stage"
    data-paused={ribbonPaused}
  >

    <svg
      className="tn-ribbon-waves"
      viewBox="0 0 1440 240"
      preserveAspectRatio="none"
      fill="none"
      aria-hidden="true"
    >

      <defs>

        <linearGradient id="tnRibbonGradient">
          <stop offset="0%" stopColor="#93c5fd" />
          <stop offset="35%" stopColor="#2563eb" />
          <stop offset="70%" stopColor="#22d3ee" />
          <stop offset="100%" stopColor="#93c5fd" />
        </linearGradient>

        <linearGradient id="tnRibbonGlass">
          <stop offset="0%" stopColor="#dbeafe" />
          <stop offset="50%" stopColor="#bfdbfe" />
          <stop offset="100%" stopColor="#cffafe" />
        </linearGradient>

      </defs>

      {/* WIDE GLASS RIBBON */}

      <path
        d="M-100 150 C150 10 300 220 550 120 S900 10 1100 130 S1350 200 1540 70"
        stroke="url(#tnRibbonGlass)"
        strokeWidth="65"
        opacity="0.48"
      />

      {/* FLOWING PARALLEL LINES */}

      {Array.from({ length: 9 }, (_, i) => (
        <path
          key={i}
          d={`
            M -100 ${118 + i * 8}
            C 150 ${-22 + i * 8}
              300 ${188 + i * 8}
              550 ${88 + i * 8}
            S 900 ${-22 + i * 8}
              1100 ${98 + i * 8}
            S 1350 ${168 + i * 8}
              1540 ${38 + i * 8}
          `}
          stroke="url(#tnRibbonGradient)"
          strokeWidth="1.2"
          opacity={0.15 + i * 0.025}
        />
      ))}

      {/* MOVING ENERGY PULSES */}

      {[0, 1, 2].map((i) => (
        <path
          key={i}
          d={`
            M -100 ${125 + i * 15}
            C 150 ${-15 + i * 15}
              300 ${195 + i * 15}
              550 ${95 + i * 15}
            S 900 ${-15 + i * 15}
              1100 ${105 + i * 15}
            S 1350 ${175 + i * 15}
              1540 ${45 + i * 15}
          `}
          className="tn-ribbon-energy"
          stroke="url(#tnRibbonGradient)"
          strokeWidth="2.5"
          strokeLinecap="round"
          style={{
            animationDelay: `${i * -1.5}s`,
          }}
        />
      ))}

    </svg>

    {/* CONTINUOUS FLOATING LOGOS */}

    <div className="tn-ribbon-track">

      {[0, 1].map((group) => (

        <div
          className="tn-ribbon-group"
          key={group}
          aria-hidden={group === 1}
        >

          {[...experts, ...experts].map((expert, index) => (

            <div
              key={`${group}-${index}`}
              className="tn-ribbon-item"
              aria-hidden={index >= experts.length}
              style={{
                animationDelay: `${index * -0.65}s`,
              }}
            >

              <div className="tn-ribbon-card">

                <img
                  src={expert.src}
                  alt={expert.alt}
                  decoding="async"
                />

              </div>

            </div>

          ))}

        </div>

      ))}

    </div>

    <div className="tn-ribbon-fade-left" />
    <div className="tn-ribbon-fade-right" />

  </div>

  {/* RIBBON FOOTER */}

  <div className="flex items-center justify-center gap-3 px-4">

    <div className="h-px w-8 bg-gradient-to-r from-transparent to-blue-300 md:w-20" />

    <span className="text-center text-[10px] font-semibold tracking-[0.15em] text-blue-600">
      CONNECTING EXPERTISE. DRIVING INNOVATION.
    </span>

    <div className="h-px w-8 bg-gradient-to-l from-transparent to-blue-300 md:w-20" />

    <button
      type="button"
      onClick={() => setRibbonPaused((value) => !value)}
      aria-label={ribbonPaused ? "Resume animation" : "Pause animation"}
      className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-blue-200 bg-white text-xs text-blue-600 shadow-sm"
    >
      {ribbonPaused ? "▶" : "Ⅱ"}
    </button>

  </div>

</div>

    </section>
  );
};

export default Clients;
