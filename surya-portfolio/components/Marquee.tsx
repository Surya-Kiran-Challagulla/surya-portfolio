import { MARQUEE } from '@/lib/content';

export default function Marquee() {
  // rendered twice so the -50% keyframe loops seamlessly
  const loop = [...MARQUEE, ...MARQUEE];

  return (
    <div className="marquee" aria-hidden>
      <div className="marquee-track">
        {loop.map((skill, i) => (
          <span key={`${skill}-${i}`}>
            {skill}
            <i>·</i>
          </span>
        ))}
      </div>
    </div>
  );
}
