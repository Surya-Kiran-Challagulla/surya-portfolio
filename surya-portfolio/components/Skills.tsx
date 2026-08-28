'use client';

import { useState } from 'react';
import Reveal from './Reveal';
import { SKILLS } from '@/lib/content';

export default function Skills() {
  const [active, setActive] = useState<string>(SKILLS[0].key);
  const panel = SKILLS.find((g) => g.key === active) ?? SKILLS[0];

  return (
    <section id="skills">
      <Reveal className="sec-head">
        <p className="eyebrow">Skills</p>
        <h2 className="display">Technical orbit</h2>
        <p className="lede">
          A systems-first toolkit built across enterprise delivery, cloud platforms, and real-time
          data work.
        </p>
      </Reveal>

      <Reveal className="orbit" delay={0.06}>
        <div className="tabs" role="tablist" aria-label="Skill categories">
          {SKILLS.map((g) => (
            <button
              key={g.key}
              type="button"
              role="tab"
              aria-selected={g.key === active}
              className={`tab${g.key === active ? ' active' : ''}`}
              onClick={() => setActive(g.key)}
            >
              {g.label}
            </button>
          ))}
        </div>

        <div>
          <div className="panel active" key={panel.key}>
            <h3>{panel.title}</h3>
            <div className="sub">{panel.sub}</div>
            <div className="pills">
              {panel.items.map((s) => <span className="pill" key={s}>{s}</span>)}
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
