import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { mountNeuralCore } from './neuralCore';
import './NeuralHero.css';

const capabilities = [
  { name: 'Automation', description: 'Smart workflows', icon: 'workflow' },
  { name: 'Analytics', description: 'Live intelligence', icon: 'analytics' },
  { name: 'Intelligence', description: 'AI-powered decisions', icon: 'intelligence' },
  { name: 'Connected', description: 'Digital ecosystems', icon: 'connected' },
];

function CapabilityIcon({ type }) {
  const paths = {
    workflow: <><rect x="3" y="3" width="6" height="6" rx="1.5"/><rect x="15" y="15" width="6" height="6" rx="1.5"/><path d="M6 9v5a4 4 0 0 0 4 4h5M15 6h6M18 3v6"/></>,
    analytics: <><path d="M3 17V7m0 10h18M5 14l4-5 4 3 6-7"/><circle cx="19" cy="5" r="1"/></>,
    intelligence: <><path d="M12 3v18M12 5C8 0 3 4 5 8c-4 2-3 7 0 8-1 5 5 7 7 2m0-13c4-5 9-1 7 3 4 2 3 7 0 8 1 5-5 7-7 2M6 9l3 2m9-2-3 2M6 16l3-2m9 2-3-2"/></>,
    connected: <><path d="M12 3l9 5-9 5-9-5 9-5zM3 12l9 5 9-5M3 16l9 5 9-5"/></>,
  };
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[type]}</svg>;
}

export function NeuralCore() {
  const canvasRef = useRef(null);
  const engineRef = useRef(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (!canvasRef.current) return;
    engineRef.current = mountNeuralCore(canvasRef.current);
    return () => {
      engineRef.current?.destroy();
      engineRef.current = null;
    };
  }, []);

  useEffect(() => {
    engineRef.current?.setPaused(paused);
  }, [paused]);

  return (
    <div className={`tn26-visual${paused ? ' tn26-paused' : ''}`}>
      <div className="tn26-stage">
        <canvas ref={canvasRef} className="tn26-canvas" aria-hidden="true" />
        <div className="tn26-core-label" aria-hidden="true">AI</div>
        <div className="tn26-capabilities" aria-label="AI capabilities">
          {capabilities.map((item, i) => (
            <div className={`tn26-capability tn26-capability-${i}`} key={item.name}>
              <span className="tn26-cap-icon"><CapabilityIcon type={item.icon} /></span>
              <span className="tn26-cap-copy">
                <strong>{item.name}</strong><small>{item.description}</small>
              </span>
            </div>
          ))}
        </div>
      </div>
      <button className="tn26-motion" type="button" onClick={() => setPaused(p => !p)} aria-pressed={paused}>
        <span aria-hidden="true">{paused ? '▶' : 'Ⅱ'}</span> {paused ? 'Play motion' : 'Pause motion'}
      </button>
    </div>
  );
}

/*
 * Keep your existing dynamic text/state if Banner previously rotated content:
 * <NeuralHero dynamicTitle={activeTitle} description={activeDescription} />
 * Or pass the existing CTA with cta={<YourExistingButton />} to preserve its handler.
 * Keep Header, CloudScoreCallout, WhatsApp, chatbot, routing and other sections untouched.
 */
export default function NeuralHero({
  eyebrow = 'DRIVING THE FUTURE',
  headlineFirst = 'WHERE INNOVATION',
  headlineSecond = 'MEETS AUTOMATION',
  dynamicTitle = 'Intelligent Automation',
  description = 'Leveraging smart systems to streamline workflows, optimize efficiency and empower businesses to achieve more with technology.',
  cta,
}) {
  return (
    <section className="tn26-hero" aria-label="TechnovaHub introduction">
      <div className="tn26-inner">
        <div className="tn26-content">
          <p className="tn26-eyebrow"><span aria-hidden="true" />{eyebrow}</p>
          <h1 className="tn26-headline">
            <span>{headlineFirst}</span>
            <span className="tn26-accent">{headlineSecond}</span>
          </h1>
          <h2 className="tn26-title">{dynamicTitle}</h2>
          <p className="tn26-description">{description}</p>
          <div className="tn26-cta-row">
            {cta || <Link className="tn26-cta" to="/about">DISCOVER MORE <span aria-hidden="true">↗</span></Link>}
          </div>
        </div>
        <NeuralCore />
      </div>
    </section>
  );
}
