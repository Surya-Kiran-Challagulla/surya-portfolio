import Reveal from './Reveal';
import { PROJECTS } from '@/lib/content';

export default function Projects() {
  return (
    <section id="work">
      <Reveal className="sec-head">
        <p className="eyebrow">Recent builds</p>
        <h2 className="display">
          Systems I’m excited<br />to have shipped.
        </h2>
        <p className="lede">
          Distributed rails, real-time engines, and AI copilots that stay calm when the load spikes.
        </p>
      </Reveal>

      <Reveal className="cards" delay={0.06}>
        {PROJECTS.map((p, i) => (
          <article className="card" key={p.name}>
            <div className="idx">/ {String(i + 1).padStart(2, '0')}</div>
            <h3>{p.name}</h3>
            <p>{p.body}</p>
            <div className="tags">
              {p.tags.map((t) => <span className="tag" key={t}>{t}</span>)}
            </div>
            <a className="link" href={p.href} target="_blank" rel="noopener noreferrer">
              View repository →
            </a>
          </article>
        ))}
      </Reveal>
    </section>
  );
}
