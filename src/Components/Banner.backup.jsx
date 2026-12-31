import { Suspense, lazy, useEffect, useState } from "react";
import { ArrowUpRight, Pause, Play } from "lucide-react";
import { useNavigate } from "react-router-dom";
import "./HeroStyles.css";

const AIGlobeScene = lazy(() => import("./AIGlobeScene"));

const GlobeFallback = () => (
  <div className="th-globe-fallback" aria-label="Connected AI systems visualization">
    <div className="th-fallback-grid" /><div className="th-fallback-core"><span>AI</span></div>
    <i className="th-fallback-orbit th-fallback-orbit-one" /><i className="th-fallback-orbit th-fallback-orbit-two" />
  </div>
);

const Banner = () => {
  const navigate = useNavigate();
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    const hero = document.querySelector(".th-hero");
    if (!hero) return undefined;
    const onScroll = () => { const progress = Math.min(window.scrollY / Math.max(hero.offsetHeight, 1), 1); hero.style.setProperty("--hero-scroll", progress.toFixed(3)); };
    window.addEventListener("scroll", onScroll, { passive: true }); onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <header className={`th-hero ${paused ? "is-paused" : ""}`}>
      <div className="th-hero-wash" aria-hidden="true" />
      <div className="th-hero-shell">
        <div className="th-hero-copy">
          <div className="th-eyebrow"><span /> DRIVING THE FUTURE</div>
          <h1>WHERE INNOVATION<br /><strong>MEETS AUTOMATION</strong></h1>
          <h2>Intelligent <em>Automation</em></h2><div className="th-copy-rule" />
          <p>Leveraging smart systems to streamline workflows, optimize efficiency and empower businesses to achieve more with technology.</p>
          <button className="th-hero-cta" type="button" onClick={() => navigate("/about")}>DISCOVER MORE <ArrowUpRight size={17} strokeWidth={2.2} /></button>
          <div className="th-copy-meta"><span className="th-status-dot" /> AI systems for a connected business</div>
        </div>
        <div className="th-visual" aria-label="Interactive AI globe showing connected digital systems">
          <Suspense fallback={<GlobeFallback />}><AIGlobeScene paused={paused} /></Suspense>
          <button className="th-motion-toggle" type="button" onClick={() => setPaused((value) => !value)} aria-pressed={paused} aria-label={paused ? "Resume globe animation" : "Pause globe animation"}>{paused ? <Play size={14} /> : <Pause size={14} />} {paused ? "Resume motion" : "Pause motion"}</button>
        </div>
      </div><div className="th-hero-scroll" aria-hidden="true"><span /> SCROLL TO EXPLORE</div>
    </header>
  );
};
export default Banner;
