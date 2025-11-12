import Tag from './Tag';

export type Idea = {
  id: string;
  title: string;
  description: string;
  difficulty: 'beginner' | 'intermediate';
  domain: 'web' | 'ai' | 'productivity' | 'social' | 'health' | 'education';
  features: string[];
};

export default function IdeaCard({ idea, highlight = false }: { idea: Idea; highlight?: boolean }) {
  return (
    <article className={`card ${highlight ? 'highlight' : ''}`}>
      <h3>{idea.title}</h3>
      <p>{idea.description}</p>
      <div className="tags">
        <Tag>{idea.difficulty}</Tag>
        <Tag>{idea.domain}</Tag>
        {idea.features.slice(0, 3).map((f) => (
          <Tag key={f}>{f}</Tag>
        ))}
      </div>
    </article>
  );
}
