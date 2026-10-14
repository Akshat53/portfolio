'use client';

import { useEffect, useRef, useState } from 'react';
import { resumeData as r } from '@/lib/resume-data';

// The About page: who Akshat is, how he works, and the path that produced him.
// Everything here is factual — it is read straight from the same data the
// résumé renders, so the two can never drift apart.

const YEARS = 4;

const PRINCIPLES = [
  {
    n: '01',
    title: 'Latency is a feature',
    body: 'The half-second between someone speaking and the screen answering is the product. I measure it, budget it, and defend it — reconnects, optimistic updates and skeletons are all in service of it.',
  },
  {
    n: '02',
    title: 'Accessible or unfinished',
    body: 'WCAG AA is the floor, not the ceiling. Focus rings, labels, and a layout that holds from 320 to 2560px are part of done, because the interface is where people talk.',
  },
  {
    n: '03',
    title: 'Ship, then sharpen',
    body: 'Production beats perfect. Get it correct and observable first, then take the second pass on polish — never the other way round. Nothing ships without tests and a way to see it fail.',
  },
  {
    n: '04',
    title: 'Own the whole path',
    body: 'From the component to the CI to the incident channel. I would rather understand the entire route a request takes than hand off the parts I find uncomfortable.',
  },
];

const FACTS = [
  { k: 'Years shipping', v: `${YEARS}+` },
  { k: 'Client sites on my widget', v: '100+' },
  { k: 'Enterprise clients served', v: '500+' },
  { k: 'Lighthouse, sparktg.com', v: '98+' },
  { k: 'Chat widget latency', v: '<500ms' },
  { k: 'Widget uptime', v: '99.9%' },
];

const NOW = [
  'Building the embeddable WebRTC calling widget and SparkChat at SparkTG',
  'Using AI tooling (Claude Code, Codex) as a pair, not a proxy',
  'Studying for remote US roles where real-time is the core problem',
];

function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setSeen(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -8% 0px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return { ref, seen };
}

function Reveal({
  children,
  delay = 0,
  as: Tag = 'div',
  className = '',
}: {
  children: React.ReactNode;
  delay?: number;
  as?: 'div' | 'section' | 'li' | 'article';
  className?: string;
}) {
  const { ref, seen } = useReveal<HTMLDivElement>();
  return (
    <Tag
      ref={ref as never}
      className={`ab-rise ${seen ? 'is-in' : ''} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </Tag>
  );
}

export default function AboutView() {
  const p = r.personal;
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <div className={`ab ${mounted ? 'is-mounted' : ''}`} id="top">
      {/* ---------------------------------------------------------- top bar */}
      <header className="ab-bar">
        <a className="ab-bar-id" href="/" aria-label="Back to the home page">
          <span className="ab-bar-mark">AKS</span>
          <span className="ab-bar-dot" aria-hidden="true" />
          <span className="ab-bar-label">About</span>
        </a>
        <nav aria-label="About page">
          <ul className="ab-bar-nav">
            <li><a href="#who">Who</a></li>
            <li><a href="#work">Work</a></li>
            <li><a href="#how">How</a></li>
            <li><a href="#path">Path</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </nav>
        <a className="ab-bar-cta" href="/resume">
          Résumé <span aria-hidden="true">↗</span>
        </a>
      </header>

      <main>
        {/* ------------------------------------------------------------ hero */}
        <section className="ab-hero" aria-labelledby="ab-h1">
          <p className="ab-eyebrow ab-mono">
            <span aria-hidden="true" /> About · Noida, India · UTC+5:30
          </p>

          <h1 id="ab-h1" className="ab-h1">
            <span className="ab-h1-line">Akshat Kumar</span>
            <span className="ab-h1-line ab-h1-accent">Singh</span>
          </h1>

          <p className="ab-role">
            {p.title} building the interfaces where people talk — calling widgets, chat
            widgets, and real-time sync.
          </p>

          <div className="ab-hero-meta ab-mono">
            <span>{p.location}</span>
            <span aria-hidden="true">/</span>
            <span>{YEARS}+ years in production</span>
            <span aria-hidden="true">/</span>
            <a href={`mailto:${p.email}`}>{p.email}</a>
          </div>

          <div className="ab-hero-actions">
            <a className="ab-btn ab-btn-solid" href={`mailto:${p.email}`}>
              Start a conversation
            </a>
            <a className="ab-btn" href="/resume">
              Read the résumé
            </a>
          </div>
        </section>

        {/* ------------------------------------------------------------ facts */}
        <section className="ab-facts" aria-label="By the numbers">
          <ul>
            {FACTS.map((f, i) => (
              <li key={f.k}>
                <Reveal delay={i * 60}>
                  <span className="ab-fact-v">{f.v}</span>
                  <span className="ab-fact-k ab-mono">{f.k}</span>
                </Reveal>
              </li>
            ))}
          </ul>
        </section>

        {/* ------------------------------------------------------------- who */}
        <section className="ab-sec" id="who" aria-labelledby="ab-who-h">
          <Reveal>
            <p className="ab-eyebrow ab-mono"><span aria-hidden="true" /> Who I am</p>
            <h2 id="ab-who-h" className="ab-h2">
              I care about the half-second between someone speaking and the screen
              answering.
            </h2>
          </Reveal>

          <div className="ab-cols">
            <Reveal delay={80} className="ab-col">
              <p>
                I am a frontend engineer at <strong>SparkTG</strong>, on a cloud
                communication platform — cloud telephony, IVR and AI voice bots. My work
                sits where a person and a system meet: an embeddable WebRTC calling
                widget in production at <strong>Zomato Nugget</strong> and{' '}
                <strong>Eternal</strong>, and <strong>SparkChat</strong>, an AI chat
                widget embedded on more than 100 client websites.
              </p>
              <p>
                Before that I built a fashion e-commerce platform end to end, and
                enterprise FinTech dashboards at <strong>Wipro</strong> with Java Spring
                Boot behind them. Four years, one through-line: interfaces that have to
                stay correct while data is moving underneath them.
              </p>
            </Reveal>

            <Reveal delay={160} className="ab-col">
              <p className="ab-col-label ab-mono">What that means day to day</p>
              <ul className="ab-list">
                <li>WebRTC media that survives a dropped connection</li>
                <li>Optimistic UI over WebSockets, reconciled without flicker</li>
                <li>Web Components that stay isolated inside someone else&apos;s page</li>
                <li>Accessibility verified, not assumed — WCAG AA</li>
                <li>Bundles split, measured, and kept under budget</li>
              </ul>
            </Reveal>
          </div>
        </section>

        {/* ----------------------------------------------------------- skills */}
        <section className="ab-sec ab-sec-tight" id="work" aria-labelledby="ab-work-h">
          <Reveal>
            <p className="ab-eyebrow ab-mono"><span aria-hidden="true" /> What I work with</p>
            <h2 id="ab-work-h" className="ab-h2 ab-h2-sm">The stack, grouped by what it is for.</h2>
          </Reveal>

          <div className="ab-groups">
            {Object.entries(r.skills).map(([group, items], i) => (
              <Reveal key={group} delay={i * 50} as="article" className="ab-group">
                <h3 className="ab-group-h ab-mono">{group}</h3>
                <ul>
                  {items.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ------------------------------------------------------------ how */}
        <section className="ab-sec" id="how" aria-labelledby="ab-how-h">
          <Reveal>
            <p className="ab-eyebrow ab-mono"><span aria-hidden="true" /> How I work</p>
            <h2 id="ab-how-h" className="ab-h2 ab-h2-sm">Four rules I actually follow.</h2>
          </Reveal>

          <ol className="ab-principles">
            {PRINCIPLES.map((pr, i) => (
              <li key={pr.n}>
                <Reveal delay={i * 70} as="article" className="ab-principle">
                  <span className="ab-principle-n ab-mono">{pr.n}</span>
                  <h3>{pr.title}</h3>
                  <p>{pr.body}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </section>

        {/* ------------------------------------------------------------ path */}
        <section className="ab-sec" id="path" aria-labelledby="ab-path-h">
          <Reveal>
            <p className="ab-eyebrow ab-mono"><span aria-hidden="true" /> The path</p>
            <h2 id="ab-path-h" className="ab-h2 ab-h2-sm">
              {YEARS}+ years, three companies, one direction.
            </h2>
          </Reveal>

          <ol className="ab-timeline">
            {r.experience.map((e, i) => (
              <li key={e.company}>
                <Reveal delay={i * 80} className="ab-tl-item">
                  <span className="ab-tl-dot" aria-hidden="true" />
                  <div className="ab-tl-body">
                    <p className="ab-tl-when ab-mono">{e.duration}</p>
                    <h3>
                      {e.position} <span className="ab-tl-co">· {e.company}</span>
                    </h3>
                    <p className="ab-tl-desc">{e.description}</p>
                    <ul className="ab-tl-ach">
                      {e.achievements.slice(0, 3).map((a) => (
                        <li key={a}>{a}</li>
                      ))}
                    </ul>
                    <ul className="ab-tl-tags ab-mono">
                      {e.technologies.slice(0, 6).map((t) => (
                        <li key={t}>{t}</li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>

          <Reveal delay={120} className="ab-now">
            <p className="ab-col-label ab-mono">Right now</p>
            <ul className="ab-list">
              {NOW.map((n) => (
                <li key={n}>{n}</li>
              ))}
            </ul>
          </Reveal>
        </section>

        {/* --------------------------------------------------- beyond the code */}
        <section className="ab-sec ab-sec-tight" aria-labelledby="ab-beyond-h">
          <Reveal>
            <p className="ab-eyebrow ab-mono"><span aria-hidden="true" /> Beyond the code</p>
            <h2 id="ab-beyond-h" className="ab-h2 ab-h2-sm">Credentials and the rest.</h2>
          </Reveal>

          <div className="ab-cards">
            <Reveal as="article" className="ab-card">
              <h3 className="ab-card-h ab-mono">Education</h3>
              <ul>
                {r.education.map((e) => (
                  <li key={e.degree}>
                    <strong>{e.degree}</strong>
                    <span>{e.institution} · {e.location}</span>
                    <span className="ab-mono">{e.year}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={80} as="article" className="ab-card">
              <h3 className="ab-card-h ab-mono">Certifications</h3>
              <ul>
                {r.certifications.map((c) => (
                  <li key={c.name}>
                    <strong>{c.name}</strong>
                    <span>{c.issuer}</span>
                    <span className="ab-mono">{c.year}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={160} as="article" className="ab-card">
              <h3 className="ab-card-h ab-mono">Off the clock</h3>
              <p>
                I read changelogs like other people read the news, take the long way
                home thinking about a rendering bug, and keep a terminal open for
                whatever I am automating next.
              </p>
            </Reveal>
          </div>
        </section>

        {/* --------------------------------------------------------- contact */}
        <section className="ab-contact" id="contact" aria-labelledby="ab-contact-h">
          <Reveal>
            <p className="ab-eyebrow ab-mono"><span aria-hidden="true" /> Contact</p>
            <h2 id="ab-contact-h" className="ab-contact-h">
              Have a real-time problem?
              <br />
              <em>Let&apos;s talk.</em>
            </h2>
            <p className="ab-contact-sub">
              Open to remote US roles and interesting frontend work. Fastest reply is
              email.
            </p>

            <div className="ab-hero-actions">
              <a className="ab-btn ab-btn-solid" href={`mailto:${p.email}`}>
                {p.email}
              </a>
              <a className="ab-btn" href={p.linkedin} target="_blank" rel="noopener noreferrer">
                LinkedIn <span aria-hidden="true">↗</span>
              </a>
              <a className="ab-btn" href={p.github} target="_blank" rel="noopener noreferrer">
                GitHub <span aria-hidden="true">↗</span>
              </a>
            </div>
          </Reveal>
        </section>
      </main>

      {/* ------------------------------------------------------------ footer */}
      <footer className="ab-foot ab-mono">
        <span>© {new Date().getFullYear()} Akshat Kumar Singh · {p.location}</span>
        <span className="ab-foot-links">
          <a href="/">home</a>
          <a href="/resume">résumé</a>
          <a href="#top">back to the top ↑</a>
        </span>
      </footer>
    </div>
  );
}
