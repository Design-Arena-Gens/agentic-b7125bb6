import IdeaCard from '@/components/IdeaCard';
import { beginnerIdeas, generateIdea } from '@/lib/ideas';
'use client';
import { useMemo, useState } from 'react';

export default function HomePage() {
  const [difficulty, setDifficulty] = useState<'beginner' | 'intermediate' | 'any'>('beginner');
  const [domain, setDomain] = useState<'any' | 'web' | 'ai' | 'productivity' | 'social' | 'health' | 'education'>('any');
  const [idea, setIdea] = useState(() => generateIdea({ difficulty: 'beginner', domain: 'any' }));

  const curated = useMemo(() => beginnerIdeas, []);

  const handleGenerate = () => {
    const d = difficulty === 'any' ? undefined : difficulty;
    const dom = domain === 'any' ? undefined : domain;
    setIdea(generateIdea({ difficulty: d, domain: dom }));
  };

  return (
    <div className="stack-lg">
      <section className="hero">
        <h1>Beginner-Friendly Hackathon Website Ideas</h1>
        <p>Simple, impactful projects you can ship in 24?48 hours.</p>
      </section>

      <section id="generator" className="panel">
        <h2>Idea Generator</h2>
        <div className="controls">
          <label>
            Difficulty
            <select value={difficulty} onChange={(e) => setDifficulty(e.target.value as any)}>
              <option value="beginner">Beginner</option>
              <option value="intermediate">Intermediate</option>
              <option value="any">Any</option>
            </select>
          </label>
          <label>
            Domain
            <select value={domain} onChange={(e) => setDomain(e.target.value as any)}>
              <option value="any">Any</option>
              <option value="web">Web</option>
              <option value="ai">AI</option>
              <option value="productivity">Productivity</option>
              <option value="social">Social</option>
              <option value="health">Health</option>
              <option value="education">Education</option>
            </select>
          </label>
          <button onClick={handleGenerate}>Generate Idea</button>
        </div>
        <IdeaCard idea={idea} highlight />
        <div className="actions">
          <a className="button" href="https://vercel.com/new" target="_blank" rel="noreferrer">Deploy Starter</a>
          <a className="button secondary" href="#tips">Read Build Tips</a>
        </div>
      </section>

      <section className="panel">
        <h2>Curated Beginner Ideas</h2>
        <div className="grid">
          {curated.map((i) => (
            <IdeaCard key={i.id} idea={i} />
          ))}
        </div>
      </section>

      <section id="tips" className="panel">
        <h2>Build Tips for Beginners</h2>
        <ul className="tips">
          <li><strong>Scope small</strong> ? MVP first: one core feature that works end-to-end.</li>
          <li><strong>Use templates</strong> ? start from Next.js examples and iterate.</li>
          <li><strong>Polish the demo</strong> ? clear landing page, 60?90s walkthrough, live URL.</li>
          <li><strong>Measure impact</strong> ? show before/after or time saved.</li>
          <li><strong>Ship continuously</strong> ? deploy early to catch issues.</li>
        </ul>
      </section>
    </div>
  );
}
