import { GITHUB_URL } from '../data/links';
import { CarIcon, GitHubIcon } from './Icons';

export default function Nav() {
  return (
    <header className="nav">
      <div className="container nav-inner">
        <a href="#top" className="brand">
          <span className="brand-mark"><CarIcon /></span>
          RentalDesk
        </a>
        <nav className="nav-links">
          <a href="#simulator">Simulator</a>
          <a href="#patterns">Patterns</a>
          <a href="#architecture">Architecture</a>
          <a href="#code">Source</a>
          <a className="btn btn-ghost btn-sm" href={GITHUB_URL} target="_blank" rel="noopener">
            <GitHubIcon /> GitHub
          </a>
        </nav>
      </div>
    </header>
  );
}
