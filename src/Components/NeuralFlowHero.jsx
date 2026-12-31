import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import flowArtwork from './neural-flow.png';
import mobileFlowArtwork from './neural-flow-mobile.png';
import { mountFlowSignals } from './flowSignals';
import './NeuralFlowHero.css';

export default function NeuralFlowHero({
  eyebrow = 'DRIVING THE FUTURE',
  headlineFirst = 'WHERE INNOVATION',
  headlineSecond = 'MEETS AUTOMATION',
  dynamicTitle = 'Intelligent Automation',
  description = 'Leveraging smart systems to streamline workflows, optimize efficiency and empower businesses to achieve more with technology.',
  cta,
}) {
  const hero = useRef(null);
  const visual = useRef(null);
  const canvas = useRef(null);

  useEffect(() => {
    if (!hero.current || !visual.current || !canvas.current) return undefined;
    return mountFlowSignals(hero.current, visual.current, canvas.current);
  }, []);

  const defaultHeadline = headlineFirst === 'WHERE INNOVATION' && headlineSecond === 'MEETS AUTOMATION';

  return (
    <section className="tn-flow-hero" ref={hero} aria-label="TechnovaHub introduction">
      <div className="tn-flow-art" aria-hidden="true">
        <div className="tn-flow-visual" ref={visual}>
          <picture className="tn-flow-picture">
            <source media="(max-width: 800px)" srcSet={mobileFlowArtwork} />
            <img className="tn-flow-image" src={flowArtwork}
              alt="" loading="eager" decoding="async" fetchPriority="high" />
          </picture>
          <canvas className="tn-flow-signals" ref={canvas} />
        </div>
        <div className="tn-flow-scrim" />
      </div>
      <div className="tn-flow-inner">
        <div className="tn-flow-copy">
          <p className="tn-flow-eyebrow">{eyebrow}</p>
          <h1 className="tn-flow-heading">
            {defaultHeadline ? (
              <>
                <span>WHERE</span>{' '}
                <span>INNOVATION</span>{' '}
                <span>MEETS</span>{' '}
                <span className="tn-flow-accent">AUTOMATION</span>
              </>
            ) : (
              <>
                <span>{headlineFirst}</span>{' '}
                <span className="tn-flow-accent">{headlineSecond}</span>
              </>
            )}
          </h1>
          <div className="tn-flow-detail">
            <h2>{dynamicTitle}</h2>
            <p>{description}</p>
          </div>
          <div className="tn-flow-actions">
            {cta || <Link className="tn-flow-cta" to="/about">DISCOVER MORE <span aria-hidden="true">↗</span></Link>}
          </div>
        </div>
      </div>
    </section>
  );
}
