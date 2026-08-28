import Reveal from './Reveal';
import { CURRENTLY, EDUCATION, STATS } from '@/lib/content';
import { asset } from '@/lib/asset';

export default function Identity() {
  return (
    <section id="identity" className="identity">
      <Reveal>
        <p className="eyebrow">01. Identity</p>
        <h2 className="display" style={{ fontSize: 'clamp(30px,4vw,52px)', marginBottom: 28 }}>
          The philosophy
        </h2>
        <p className="big">
          I like the part of engineering where a slow, tangled system becomes a fast, obvious one.
          Most of my work lives at that seam — <em>breaking monoliths into services</em>, moving batch
          jobs onto streams, replacing guesswork with dashboards that tell the truth. The goal is never
          cleverness. It is that the people depending on the system never have to think about it.
        </p>

        <div className="stats">
          {STATS.map((s) => (
            <div className="stat" key={s.l}>
              <div className="n">{s.n}</div>
              <div className="l">{s.l}</div>
            </div>
          ))}
        </div>

        <div className="actions">
          <a className="btn primary" href="#contact">Get in touch</a>
          <a className="btn" href={asset('/Surya-Kiran-Challagulla-Resume.pdf')} download>
            Download résumé
          </a>
        </div>
      </Reveal>

      <Reveal delay={0.08}>
        <p className="eyebrow">02. Education</p>
        <div className="edu">
          {EDUCATION.map((e) => (
            <div className="edu-row" key={e.degree}>
              <div>
                <div className="deg">{e.degree}</div>
                <div className="school">{e.school}</div>
              </div>
              <div className="when">{e.when}</div>
            </div>
          ))}
        </div>

        <div className="now">
          <div className="h">Currently</div>
          <ul>
            {CURRENTLY.map((c) => (
              <li key={c.lead}>
                <span><b>{c.lead}</b> {c.rest}</span>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </section>
  );
}
