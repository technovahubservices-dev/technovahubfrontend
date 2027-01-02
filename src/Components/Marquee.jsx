import React, { useState } from "react";

const Marquee = () => {
  const [paused, setPaused] = useState(false);

  return (
    <section
      className={`tn-energy-marquee ${paused ? "tn-paused" : ""}`}
      aria-label="We automate the routine so you can innovate the extraordinary"
    >
      {/* Ambient background */}
      <div className="tn-energy-glow" />

      {/* Animated energy waves */}
      <svg
        className="tn-energy-waves"
        viewBox="0 0 1440 140"
        preserveAspectRatio="none"
        fill="none"
        aria-hidden="true"
      >
        {Array.from({ length: 9 }, (_, i) => (
          <path
            key={i}
            d={`M-100 ${100 + i * 7}
                C 250 ${-80 + i * 7},
                  480 ${200 + i * 7},
                  760 ${65 + i * 7}
                S 1200 ${-60 + i * 7},
                  1540 ${45 + i * 7}`}
            stroke={i % 2 === 0 ? "#3b82f6" : "#06b6d4"}
            strokeWidth={i % 3 === 0 ? 1.5 : 0.8}
            style={{
              animationDelay: `${i * -0.7}s`,
              opacity: 0.15 + i * 0.035,
            }}
          />
        ))}
      </svg>

      {/* Scrolling content */}
      <div className="tn-marquee-window">
        <div className="tn-marquee-track" aria-hidden="true">
          {Array.from({ length: 4 }, (_, i) => (
            <div className="tn-marquee-item" key={i}>
              <span className="tn-marquee-dark">
                WE AUTOMATE THE ROUTINE
              </span>

              <span className="tn-marquee-dash" aria-hidden="true">•</span>

              <span className="tn-marquee-gradient">
                SO YOU CAN INNOVATE THE EXTRAORDINARY
              </span>

              <span className="tn-marquee-star">✳</span>
            </div>
          ))}
        </div>
      </div>

      <button
        type="button"
        className="tn-marquee-pause"
        onClick={() => setPaused(!paused)}
        aria-label={paused ? "Play animation" : "Pause animation"}
      >
        {paused ? "▶" : "Ⅱ"}
      </button>

      <style>{`
        .tn-energy-marquee {
          position: relative;
          isolation: isolate;
          width: 100%;
          height: 112px;
          overflow: hidden;
          display: flex;
          align-items: center;
          background: linear-gradient(
            110deg,
            #f8fbff 0%,
            #e3efff 30%,
            #f5fcff 60%,
            #e0f5ff 100%
          );
          border-top: 1px solid rgba(59, 130, 246, 0.18);
          border-bottom: 1px solid rgba(59, 130, 246, 0.18);
          font-family: "Poppins", sans-serif;
        }

        .tn-energy-glow {
          position: absolute;
          inset: 0;
          background:
            radial-gradient(
              ellipse at 20% 50%,
              rgba(59, 130, 246, 0.12),
              transparent 45%
            ),
            radial-gradient(
              ellipse at 80% 50%,
              rgba(6, 182, 212, 0.13),
              transparent 45%
            );
          pointer-events: none;
          animation: tnGlow 6s ease-in-out infinite alternate;
        }

        .tn-energy-waves {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          pointer-events: none;
        }

        .tn-energy-waves path {
          stroke-dasharray: 180 320;
          animation: tnWaveFlow 8s linear infinite;
        }

        .tn-marquee-window {
          position: relative;
          width: 100%;
          overflow: hidden;
          mask-image: linear-gradient(
            to right,
            transparent,
            black 5%,
            black 95%,
            transparent
          );
          -webkit-mask-image: linear-gradient(
            to right,
            transparent,
            black 5%,
            black 95%,
            transparent
          );
        }

        .tn-marquee-track {
          display: flex;
          width: max-content;
          align-items: center;
          animation: tnMarqueeScroll 38s linear infinite;
          will-change: transform;
        }

        .tn-marquee-item {
          display: flex;
          flex-shrink: 0;
          align-items: center;
          gap: 26px;
          padding-right: 48px;
          white-space: nowrap;
          font-size: clamp(22px, 2.4vw, 38px);
          font-weight: 800;
          letter-spacing: -0.8px;
          line-height: 1.4;
        }

        .tn-marquee-dark {
          color: #10213d;
        }

        .tn-marquee-dash {
          color: #60a5fa;
          font-weight: 400;
        }

        .tn-marquee-gradient {
          background: linear-gradient(
            90deg,
            #1749e8,
            #008cff,
            #06b6d4,
            #1749e8
          );
          background-size: 200% auto;
          background-clip: text;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          animation: tnTextShimmer 5s linear infinite;
        }

        .tn-marquee-star {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          color: #1689f5;
          font-size: 38px;
          margin-left: 12px;
          text-shadow:
            0 0 10px rgba(0, 153, 255, 0.35),
            0 0 24px rgba(6, 182, 212, 0.25);
          animation: tnStarRotate 9s linear infinite;
        }

        .tn-marquee-pause {
          position: absolute;
          right: 10px;
          bottom: 6px;
          z-index: 2;
          border: 1px solid #bfdbfe;
          background: rgba(255,255,255,0.85);
          color: #2563eb;
          border-radius: 50%;
          width: 24px;
          height: 24px;
          font-size: 11px;
          cursor: pointer;
        }

        .tn-energy-marquee:hover .tn-marquee-track {
          animation-play-state: paused;
        }

        .tn-paused *,
        .tn-paused .tn-energy-glow {
          animation-play-state: paused !important;
        }

        @keyframes tnMarqueeScroll {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }

        @keyframes tnWaveFlow {
          from {
            stroke-dashoffset: 0;
          }
          to {
            stroke-dashoffset: -1000;
          }
        }

        @keyframes tnTextShimmer {
          to {
            background-position: 200% center;
          }
        }

        @keyframes tnStarRotate {
          to {
            transform: rotate(360deg);
          }
        }

        @keyframes tnGlow {
          from {
            opacity: 0.5;
          }
          to {
            opacity: 1;
          }
        }

        /* Tablet view */
        @media (max-width: 1024px) {
          .tn-energy-marquee {
            height: 95px;
          }

          .tn-marquee-item {
            font-size: 28px;
            gap: 20px;
            padding-right: 35px;
          }
        }

        /* Mobile view */
        @media (max-width: 640px) {
          .tn-energy-marquee {
            height: 74px;
          }

          .tn-marquee-item {
            font-size: 20px;
            font-weight: 800;
            gap: 14px;
            padding-right: 26px;
            letter-spacing: -0.4px;
          }

          .tn-marquee-star {
            font-size: 25px;
            margin-left: 4px;
          }

          .tn-marquee-track {
            animation-duration: 30s;
          }

          .tn-energy-waves {
            opacity: 0.7;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .tn-energy-marquee * {
            animation: none !important;
          }

          .tn-marquee-item {
            white-space: normal;
            flex-wrap: wrap;
            justify-content: center;
            gap: 4px;
            width: 100vw;
            box-sizing: border-box;
            padding: 8px 28px;
            font-size: clamp(12px, 2vw, 22px);
          }

          .tn-marquee-item:not(:first-child),
          .tn-marquee-star,
          .tn-marquee-pause {
            display: none;
          }
        }
          /* Compact cinematic marquee */

.tn-energy-marquee {
  height: 76px;
}

.tn-marquee-item {
  font-size: clamp(18px, 1.7vw, 26px);
  font-weight: 600;
  letter-spacing: 0.3px;
  gap: 18px;
  padding-right: 32px;
}

.tn-marquee-star {
  font-size: 24px;
  margin-left: 6px;
}

.tn-marquee-track {
  animation-duration: 45s;
}

.tn-energy-waves {
  opacity: 0.65;
}

.tn-marquee-pause {
  width: 20px;
  height: 20px;
  font-size: 9px;
  bottom: 4px;
}

/* Tablet view */
@media (max-width: 1024px) {
  .tn-energy-marquee {
    height: 64px;
  }

  .tn-marquee-item {
    font-size: 21px;
  }
}

/* Mobile view */
@media (max-width: 640px) {
  .tn-energy-marquee {
    height: 54px;
  }

  .tn-marquee-item {
    font-size: 15px;
    font-weight: 600;
    gap: 12px;
    padding-right: 24px;
  }

  .tn-marquee-star {
    font-size: 18px;
  }

  .tn-marquee-track {
    animation-duration: 32s;
  }
}

/* Reduced motion accessibility */
@media (prefers-reduced-motion: reduce) {
  .tn-energy-marquee {
    height: auto;
    min-height: 76px;
  }

  .tn-marquee-item {
    font-size: 15px;
  }
}
      `}</style>
    </section>
  );
  
};

export default Marquee;
