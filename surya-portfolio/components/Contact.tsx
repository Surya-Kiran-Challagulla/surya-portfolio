import Reveal from './Reveal';
import { PROFILE } from '@/lib/content';

export default function Contact() {
  return (
    <section id="contact" className="contact">
      <Reveal>
        <p className="eyebrow center">Available for opportunities</p>
        <h2 className="display">
          Let’s work<br />together
        </h2>
        <p className="lede">
          Have a system that needs to get faster, calmer, or simply finished? I’d like to hear about it.
        </p>
        <a className="mailto" href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
        <div className="socials">
          <a className="btn" href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a className="btn" href={PROFILE.github} target="_blank" rel="noopener noreferrer">GitHub</a>
          <a className="btn" href={PROFILE.phoneHref}>{PROFILE.phone}</a>
        </div>
      </Reveal>
    </section>
  );
}
