import React, { useState, useEffect, useRef } from 'react';
import { PilotApply } from './PilotApply';

export const ContactSection: React.FC = () => {
  const [activeLocation, setActiveLocation] = useState<string | null>('india');
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = sectionRef.current?.querySelectorAll('.reveal-up');
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);


  return (
    <section id="s-contact" ref={sectionRef}>
      <div className="head reveal-mask">
        <h2 className="f-8">Contact & Pilot</h2>
      </div>

      {/* Adjusted Responsive "GET IN TOUCH" Heading */}
      <div className="heading reveal-mask">
        <h2 className="contact-display-title">
          Get in touch
        </h2>
      </div>

      <div className="quote reveal-up">
        <div>
          <h3 className="f-4">
            Reconciliation is only
            <br />
            half the battle.
            <br />
            Resolution is where
            <br />
            firms win.
          </h3>
        </div>
        <p className="f-8" style={{ opacity: 0.75, maxWidth: '520px', marginTop: '1vw' }}>
          Teoor helps CA firms reconcile GSTR-2B against Purchase Registers and close resulting exceptions — with clear ownership, vendor follow-ups, and reviewable evidence across all clients.
        </p>
      </div>

      {/* Regional Locations (India & Indonesia) */}
      <div className="locations reveal-up">
        <div
          className={`location ${activeLocation === 'india' ? 'is-active' : ''}`}
          onClick={() => setActiveLocation(activeLocation === 'india' ? null : 'india')}
        >
          <p className="f-8">India — HQ</p>
          <ul>
            <li>Kunsang Dorjay · Founder</li>
            <li>Ayush Khati · CTO</li>
            <li>Darjeeling, West Bengal</li>
            <li>
              <a href="mailto:kunsang@teoor.com" onClick={(e) => e.stopPropagation()}>
                kunsang@teoor.com
              </a>
            </li>
            <li>
              <a href="tel:+918250341785" onClick={(e) => e.stopPropagation()}>
                +91 82503 41785
              </a>
            </li>
          </ul>
        </div>

        <div
          className={`location ${activeLocation === 'indonesia' ? 'is-active' : ''}`}
          onClick={() => setActiveLocation(activeLocation === 'indonesia' ? null : 'indonesia')}
        >
          <p className="f-8">Indonesia — SEA</p>
          <ul>
            <li>Luthfi</li>
            <li>Jakarta, Indonesia</li>
            <li>
              <a href="mailto:luthfi@teoor.com" onClick={(e) => e.stopPropagation()}>
                luthfi@teoor.com
              </a>
            </li>
            <li>
              <a href="tel:+6287834568586" onClick={(e) => e.stopPropagation()}>
                +62 87834568586
              </a>
            </li>
          </ul>
        </div>
      </div>

      <PilotApply />
    </section>
  );
};
