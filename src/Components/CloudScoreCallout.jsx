import { Link } from 'react-router-dom';
import './CloudScoreCallout.css';

/**
 * Existing AI-score CTA moved into normal page flow.
 * Keep this component directly after Banner in the homepage.
 * The entire card is one accessible internal link.
 */
export function CloudScoreCallout({ onClick, to = '/ai_score_checker' }) {
  return (
    <aside className="tn-ai-score-callout" aria-label="AI readiness assessment">
      <Link to={to} className="tn-ai-score-card" onClick={onClick}>
        <span className="tn-ai-score-symbol" aria-hidden="true">
          <span className="tn-ai-score-check">✓</span>
        </span>
        <div className="tn-ai-score-copy">
          <h2>Are you AI-ready?</h2>
          <p>Find out where your business stands in 60 seconds.</p>
        </div>
        <span className="tn-ai-score-action">
          CHECK MY AI SCORE <span aria-hidden="true">↗</span>
        </span>
      </Link>
    </aside>
  );
}

export default CloudScoreCallout;
