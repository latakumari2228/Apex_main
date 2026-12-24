import apexLogo from '../../shared/assets/logo/apex-logo-white.svg';
import privacy from './content/privacy-policy.html?raw';
import refund from './content/refund-policy.html?raw';
import terms from './content/terms-of-service.html?raw';

// Policy text lives in ./content/*.html. Edit those files to change the wording.
export const POLICIES = {
  'privacy-policy': { title: 'Privacy policy', html: privacy },
  'refund-policy': { title: 'Refund policy', html: refund },
  'terms-of-service': { title: 'Terms of service', html: terms },
};

export default function PolicyPage({ slug }) {
  const policy = POLICIES[slug] || POLICIES['privacy-policy'];
  return (
    <>
      <header className="pol-top">
        <div className="pol-wrap pol-top-in">
          <a href="/" aria-label="Apex Consulting home">
            <img src={apexLogo} alt="Apex Consulting" className="pol-logo" />
          </a>
          <a href="/" className="pol-back">← Back to site</a>
        </div>
      </header>
      <main className="pol-wrap pol-main">
        <nav className="pol-tabs" aria-label="Policies">
          {Object.entries(POLICIES).map(([key, p]) => (
            <a key={key} href={`/${key}/`} className={key === slug ? 'on' : undefined}>
              {p.title}
            </a>
          ))}
        </nav>
        <h1 className="pol-h1">{policy.title}</h1>
        <article className="pol-body" dangerouslySetInnerHTML={{ __html: policy.html }} />
      </main>
      <footer className="pol-foot">
        <div className="pol-wrap" suppressHydrationWarning>© {new Date().getFullYear()} Apex Consulting</div>
      </footer>
    </>
  );
}
