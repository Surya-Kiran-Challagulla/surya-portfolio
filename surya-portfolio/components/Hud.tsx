'use client';

import { useEffect, useState } from 'react';
import { PROFILE } from '@/lib/content';

const { location, version } = PROFILE;

export default function Hud() {
  const [time, setTime] = useState<string>('--:--:--');

  useEffect(() => {
    const tick = () =>
      setTime(
        new Date().toLocaleTimeString('en-US', {
          timeZone: location.tz,
          hour12: false,
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
        }),
      );
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <>
      <div className="hud left" aria-hidden>
        <div><span className="k">LAT</span> {location.lat}</div>
        <div><span className="k">LNG</span> {location.lng}</div>
        <div>{location.city}</div>
      </div>
      <div className="hud right" aria-hidden>
        <div><span className="dot" />SYS.ONLINE</div>
        <div>{version}</div>
        <div suppressHydrationWarning>{time} {location.tzLabel}</div>
      </div>
    </>
  );
}
