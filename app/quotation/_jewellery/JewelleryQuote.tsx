import { Bodoni_Moda, Hanken_Grotesk } from 'next/font/google';
import type { Quotation } from '@/lib/quotations';
import { resumeData as r } from '@/lib/resume-data';
import Necklace from './Necklace';
import './jewellery.css';

// The jewellery theme. The page is a jeweller's box: a velvet lid with one necklace laid on
// it, and a satin tray inside holding the two pieces of work and what they cost.

const display = Bodoni_Moda({
  subsets: ['latin'],
  style: ['normal', 'italic'],
  variable: '--font-qj-display',
  display: 'swap',
});
const text = Hanken_Grotesk({ subsets: ['latin'], variable: '--font-qj-text', display: 'swap' });

function Rupees({ children }: { children: string }) {
  return (
    <span className="qj-rupees">
      <span className="qj-rs">₹</span>
      {children}
    </span>
  );
}

export default function JewelleryQuote({ q, slug }: { q: Quotation; slug: string }) {
  const p = r.personal;
  const tel = p.phone.replace(/[^\d]/g, '');
  const pdf = `/quotation-pdf/${slug}.pdf`;
  const whatsapp = `https://wa.me/${tel}?text=${encodeURIComponent(
    `Hi Akshat, I would like to go ahead with quotation ${q.ref}.`,
  )}`;

  return (
    <div className={`qj ${display.variable} ${text.variable}`}>
      <header className="qj-lid">
        <div className="qj-top">
          <a className="qj-by" href="/">Akshat Kumar Singh</a>
          <a className="qj-get" href={pdf} download={`Quotation-${q.ref}.pdf`}>Download PDF</a>
        </div>

        <Necklace />

        <div className="qj-title">
          <p className="qj-for">A quotation for {q.client}</p>
          <h1 className="qj-h1">{q.headline}</h1>
          <p className="qj-intro">{q.intro}</p>
        </div>

        <dl className="qj-facts">
          <div><dt>Dated</dt><dd>{q.date}</dd></div>
          <div><dt>Valid until</dt><dd>{q.validUntil}</dd></div>
          <div><dt>Reference</dt><dd>{q.ref}</dd></div>
        </dl>
      </header>

      <main className="qj-tray">
        <section className="qj-pieces" aria-label="What is included and what it costs">
          {q.items.map((it) => (
            <article key={it.name} className="qj-piece">
              <h2 className="qj-h2">{it.name}</h2>
              <p className="qj-summary">{it.summary}</p>
              <p className="qj-price">
                <Rupees>{it.price}</Rupees> <span className="qj-unit">{it.unit}</span>
              </p>
              <ul className="qj-includes">
                {it.includes.map((line) => <li key={line}>{line}</li>)}
              </ul>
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
      </main>

      <footer className="qj-close">
        <h2 className="qj-close-h">Shall we begin?</h2>
        <p className="qj-close-p">
          Say yes on WhatsApp and I will send the details for the advance. Questions first are welcome.
        </p>
        <div className="qj-actions">
          <a className="qj-btn qj-btn-foil" href={whatsapp} target="_blank" rel="noopener noreferrer">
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
      </footer>
    </div>
  );
}
