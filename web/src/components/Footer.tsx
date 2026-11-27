import { AUTHOR, GITHUB_URL } from '../data/links';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p>
          Built by <b>{AUTHOR}</b> · Java 21, React, TypeScript, Vite, Firebase Hosting
        </p>
        <a href={GITHUB_URL} target="_blank" rel="noopener">View on GitHub →</a>
      </div>
    </footer>
  );
}
