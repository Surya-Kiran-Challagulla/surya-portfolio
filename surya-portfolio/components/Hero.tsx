'use client';

import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';
import { PROFILE } from '@/lib/content';
import { asset } from '@/lib/asset';

export default function Hero() {
  const reduced = useReducedMotion();

  return (
    <section className="hero">
      <div>
        <h1 className="display">
          <span className="ln">
            <motion.span
              initial={reduced ? false : { y: '105%' }}
              animate={{ y: '0%' }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            >
              {PROFILE.first}
            </motion.span>
          </span>
          <span className="ln">
            <motion.span
              initial={reduced ? false : { y: '105%' }}
              animate={{ y: '0%' }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
            >
              {PROFILE.last}
              <span className="accent">.</span>
            </motion.span>
          </span>
        </h1>

        <motion.div
          className="role"
          initial={reduced ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.35 }}
        >
          {PROFILE.role}
        </motion.div>

        <motion.div
          className="hero-meta"
          initial={reduced ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.5 }}
        >
          <span className="chip hot">Available for opportunities</span>
          {PROFILE.chips.map((c) => (
            <span className="chip" key={c}>{c}</span>
          ))}
        </motion.div>
      </div>

      <motion.div
        className="portrait-wrap"
        initial={reduced ? false : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
      >
        <div className="portrait">
          <span className="corner tl" aria-hidden />
          <span className="corner br" aria-hidden />
          <Image
            src={asset('/portrait.jpg')}
            alt={`Portrait of ${PROFILE.fullName}`}
            width={1000}
            height={1000}
            priority
          />
          <div className="portrait-tag">{PROFILE.portraitTag}</div>
        </div>
      </motion.div>
    </section>
  );
}
