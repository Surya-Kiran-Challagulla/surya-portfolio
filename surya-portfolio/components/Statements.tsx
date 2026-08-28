import Reveal from './Reveal';
import { STATEMENTS } from '@/lib/content';

export default function Statements() {
  return (
    <section className="statements">
      {STATEMENTS.map((s, i) => (
        <Reveal key={s.heading[0]} delay={i * 0.08}>
          <h2 className="display">
            {s.heading.map((line, j) => (
              <span key={line}>
                {line}
                {j < s.heading.length - 1 ? <br /> : null}
              </span>
            ))}
          </h2>
          <p className="lede">{s.body}</p>
        </Reveal>
      ))}
    </section>
  );
}
