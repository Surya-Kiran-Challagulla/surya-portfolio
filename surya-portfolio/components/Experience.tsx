import Reveal from './Reveal';
import { EXPERIENCE } from '@/lib/content';

export default function Experience() {
  return (
    <section id="career">
      <Reveal className="sec-head">
        <p className="eyebrow">Career</p>
        <h2 className="display">Experience</h2>
        <p className="lede">
          Roles that shaped how I think about systems — from enterprise delivery in India to
          cloud-native platforms serving mortgage operations at scale.
        </p>
      </Reveal>

      {EXPERIENCE.map((job, i) => (
        <Reveal className="job" key={job.company} delay={i * 0.06}>
          <div>
            <div className="logo">{job.company}</div>
            <div className="when">{job.when}</div>
            <div className="where">{job.where}</div>
          </div>
          <div>
            <h3>{job.title}</h3>
            <p>{job.body}</p>
            <ul className="notes">
              {job.notes.map((n) => <li key={n}>{n}</li>)}
            </ul>
            <div className="tags">
              {job.tags.map((t) => <span className="tag" key={t}>{t}</span>)}
            </div>
          </div>
        </Reveal>
      ))}
    </section>
  );
}
