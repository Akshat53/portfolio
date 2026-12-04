import { Jost } from 'next/font/google';
import type { Quotation } from '@/lib/quotations';
import { resumeData as r } from '@/lib/resume-data';
import Necklace from './Necklace';
import './jewellery.css';

// The jewellery theme. A showroom: a green velvet display with one diamond necklace under
// the lamp, then two glass-case cards holding the offers. Prices sit on the string tags a
// jeweller ties to each piece, and the three payments are beads on a chain, sized by share.

const jost = Jost({ subsets: ['latin'], variable: '--font-qj', display: 'swap' });

function Rupees({ children }: { children: string }) {
  return <span className="qj-rupees">₹{children}</span>;
}

export default function JewelleryQuote({ q, slug }: { q: Quotation; slug: string }) {
  const p = r.personal;
  const tel = p.phone.replace(/[^\d]/g, '');
  const pdf = `/quotation-pdf/${slug}.pdf`;
  const whatsapp = `https://wa.me/${tel}?text=${encodeURIComponent(
    `Hi Akshat, I would like to go ahead with quotation ${q.ref}.`,
  )}`;

  return (
    <div className={`qj ${jost.variable}`}>
      <header className="qj-hero">
        <div className="qj-top">
          <a className="qj-by" href="/">{p.name}</a>
          <a className="qj-get" href={pdf} download={`Quotation-${q.ref}.pdf`}>Download PDF</a>
        </div>

        <div className="qj-hero-grid">
          <div className="qj-title">
            <p className="qj-for">Quotation for {q.client}</p>
            <h1 className="qj-h1">{q.headline}</h1>
            <p className="qj-intro">{q.intro}</p>
            <dl className="qj-facts">
              <div><dt>Dated</dt><dd>{q.date}</dd></div>
              <div><dt>Valid until</dt><dd>{q.validUntil}</dd></div>
              <div><dt>Reference</dt><dd>{q.ref}</dd></div>
            </dl>
          </div>
          <Necklace />
        </div>
      </header>

      <main className="qj-main">
        <section className="qj-pieces" aria-label="What is included and what it costs">
          {q.items.map((it) => (
            <article key={it.name} className="qj-piece">
              <div className="qj-piece-head">
                <div>
                  <h2 className="qj-h2">{it.name}</h2>
                  <p className="qj-summary">{it.summary}</p>
                </div>
                <p className="qj-tag">
                  <svg className="qj-tag-string" viewBox="0 0 64 54" aria-hidden="true" focusable="false">
                    <path d="M 50 43 C 30 52 2 40 12 3" />
                  </svg>
                  <span className="qj-tag-card">
                    <span className="qj-tag-eye" aria-hidden="true" />
                    <span className="qj-tag-price"><Rupees>{it.price}</Rupees></span>
                    <span className="qj-tag-unit">{it.unit}</span>
                  </span>
                </p>
              </div>
              <div className="qj-groups">
                {it.groups.map((g) => (
                  <div key={g.title}>
                    <h3 className="qj-group-h">{g.title}</h3>
                    <ul className="qj-includes">
                      {g.lines.map((line) => <li key={line}>{line}</li>)}
                    </ul>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </section>

        <section className="qj-pay" aria-labelledby="qj-pay-h">
          <h2 className="qj-h2" id="qj-pay-h">The store is paid for in three parts</h2>
          <ol className="qj-beads">
            {q.payment.map((s) => (
              <li key={s.percent} style={{ '--share': s.percent } as React.CSSProperties}>
                <span className="qj-bead" aria-hidden="true" />
                <span className="qj-bead-amount"><Rupees>{s.amount}</Rupees></span>
                <span className="qj-bead-when">{s.percent}% {s.when}</span>
              </li>
            ))}
          </ol>
          <p className="qj-fine">{q.paymentNote}</p>
        </section>

        <section className="qj-rest">
          <div>
            <h2 className="qj-h3">When it will be ready</h2>
            <p className="qj-body">{q.timeline}</p>
          </div>
          <div>
            <h2 className="qj-h3">What stays with you</h2>
            <dl className="qj-yours">
              {q.yours.map((y) => (
                <div key={y.what}>
                  <dt>{y.what}</dt>
                  <dd>{y.detail}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <div className="qj-bar">
          <p className="qj-bar-sum">
            {q.items.map((it, n) => (
              <span key={it.name}>
                {n > 0 && <span className="qj-bar-plus"> + </span>}
                <b><Rupees>{it.price}</Rupees></b> {it.unit}
              </span>
            ))}
          </p>
          <a className="qj-bar-btn" href={whatsapp} target="_blank" rel="noopener noreferrer">Accept on WhatsApp</a>
        </div>
      </main>

      <footer className="qj-close">
        <div className="qj-close-in">
          <h2 className="qj-close-h">Shall we begin?</h2>
          <p className="qj-close-p">
            Say yes on WhatsApp and I will send the details for the advance. Questions first are welcome.
          </p>
          <div className="qj-actions">
            <a className="qj-btn qj-btn-solid" href={whatsapp} target="_blank" rel="noopener noreferrer">
              Accept on WhatsApp
            </a>
            <a className="qj-btn" href={pdf} download={`Quotation-${q.ref}.pdf`}>Download the quotation</a>
          </div>
          <address className="qj-sign">
            <span className="qj-sign-name">{p.name}</span>
            <a href={`tel:+${tel}`}>{p.phone}</a>
            <a href={`mailto:${p.email}`}>{p.email}</a>
            <a href="/">iamakshat.in</a>
          </address>
        </div>
      </footer>
    </div>
  );
}
