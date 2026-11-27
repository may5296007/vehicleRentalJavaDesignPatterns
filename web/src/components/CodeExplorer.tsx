import { useMemo } from 'react';
import hljs from 'highlight.js/lib/core';
import java from 'highlight.js/lib/languages/java';
import { GITHUB_URL } from '../data/links';
import { JAVA_FILES } from '../data/javaSources';

hljs.registerLanguage('java', java);

interface Props {
  activeFile: string;
  onSelect: (path: string) => void;
}

export default function CodeExplorer({ activeFile, onSelect }: Props) {
  const groups = useMemo(() => {
    const map = new Map<string, typeof JAVA_FILES>();
    for (const f of JAVA_FILES) map.set(f.group, [...(map.get(f.group) ?? []), f]);
    return [...map.entries()];
  }, []);

  const file = JAVA_FILES.find((f) => f.path === activeFile) ?? JAVA_FILES[0];
  const html = useMemo(() => hljs.highlight(file.source, { language: 'java' }).value, [file]);
  const lineCount = file.source.trimEnd().split('\n').length;

  return (
    <section id="code" className="section container">
      <div className="section-head">
        <p className="eyebrow">Source</p>
        <h2>Browse the Java code</h2>
        <p>
          These are the real files from <code>core/</code>, bundled into the page at build time: {JAVA_FILES.length} files.
        </p>
      </div>

      <div className="explorer">
        <nav className="tree" aria-label="Java files">
          {groups.map(([group, files]) => (
            <div key={group} className="tree-group">
              <div className="tree-pkg">{group}</div>
              {files.map((f) => (
                <button key={f.path} className={`tree-file ${f.path === file.path ? 'active' : ''}`} onClick={() => onSelect(f.path)}>
                  {f.name}
                </button>
              ))}
            </div>
          ))}
        </nav>
        <div className="code-view">
          <div className="code-title">
            <span>core/src/{file.path.replace(/^(main|test)\//, '$1/java/com/vehiclerental/')}</span>
            <a href={`${GITHUB_URL}/blob/master/core/src/${file.path.replace(/^(main|test)\//, '$1/java/com/vehiclerental/')}`} target="_blank" rel="noopener">
              {lineCount} lines · GitHub ↗
            </a>
          </div>
          <pre>
            <code className="hljs language-java" dangerouslySetInnerHTML={{ __html: html }} />
          </pre>
        </div>
      </div>
    </section>
  );
}
