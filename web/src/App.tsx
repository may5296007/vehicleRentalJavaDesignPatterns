import { useState } from 'react';
import Nav from './components/Nav';
import Hero from './components/Hero';
import Simulator from './components/Simulator';
import Patterns from './components/Patterns';
import Architecture from './components/Architecture';
import CodeExplorer from './components/CodeExplorer';
import Footer from './components/Footer';
import { DEFAULT_FILE } from './data/javaSources';

export default function App() {
  const [activeFile, setActiveFile] = useState(DEFAULT_FILE);

  const openFile = (path: string) => {
    setActiveFile(path);
    document.getElementById('code')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <Nav />
      <main id="top">
        <Hero />
        <Simulator />
        <Patterns onOpenFile={openFile} />
        <Architecture />
        <CodeExplorer activeFile={activeFile} onSelect={setActiveFile} />
      </main>
      <Footer />
    </>
  );
}
