// The real Java files from ../core, bundled as raw text at build time.
const modules = import.meta.glob('../../../core/src/**/*.java', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

export interface JavaFile {
  /** e.g. "main/state/PendingState.java" */
  path: string;
  name: string;
  /** e.g. "state", "(root)", "test/validation" */
  group: string;
  source: string;
}

export const JAVA_FILES: JavaFile[] = Object.entries(modules)
  .map(([key, source]) => {
    const [, kind, rest] = key.match(/core\/src\/(main|test)\/java\/com\/vehiclerental\/(.*)$/)!;
    const parts = rest.split('/');
    const name = parts.pop()!;
    const pkg = parts.join('.') || 'vehiclerental';
    return {
      path: `${kind}/${rest}`,
      name,
      group: kind === 'test' ? `test · ${pkg}` : pkg,
      source: source.replace(/\r\n/g, '\n'),
    };
  })
  .sort((a, b) => a.path.localeCompare(b.path));

export const DEFAULT_FILE = 'main/RentalDesk.java';

