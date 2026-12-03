import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import { liminal as b } from '@/data/liminalAnnouncement.js';
import { arc } from '@/data/liminalArc.js';
import { links } from '@/data/siteContent.js';
import '@/styles/liminal-theme.css';

// Deep link into the PDF at a printed page number.
const pdfAt = (printedPage) => `${arc.file}#page=${printedPage + arc.pdfOffset}`;

const feedbackHref = (() => {
  const body = [
    'Page (printed number) or chapter:',
    '',
    'What I noticed:',
    '',
    'Kind of note (typo / continuity / confusing / slow / loved it):',
    '',
  ].join('\n');
  return `mailto:${arc.feedbackEmail}?subject=${encodeURIComponent('ARC feedback — LIMINAL 18:17')}&body=${encodeURIComponent(body)}`;
})();

function Stamp({ children }) {
  return (
    <p className="lm-stamp">
      <span>{children}</span>
    </p>
  );
}

function ContentsRow({ numeral, title, page, nested }) {
  return (
    <li className={`lm-arc-row${nested ? ' lm-arc-row--nested' : ''}`}>
      <a href={pdfAt(page)} target="_blank" rel="noopener noreferrer">
        <span className="lm-arc-num">{numeral}</span>
        <span className="lm-arc-name">{title}</span>
        <span className="lm-arc-fill" aria-hidden="true" />
        <span className="lm-arc-page">
          <span className="lm-sr">page </span>
          {page}
        </span>
      </a>
    </li>
  );
}

export default function LiminalArcPage() {
  const url = `${b.siteUrl}${arc.path}`;
  const title = `${b.title} — advance reader copy`;

  return (
    <>
      <Helmet>
        <title>{title}</title>
        <meta name="description" content="Advance reader copy of LIMINAL 18:17 by Elian Voigt. Uncorrected, not for distribution." />
        <meta name="robots" content="noindex, nofollow, noarchive" />
        <link rel="canonical" href={url} />
      </Helmet>

      <div className="voigt-brand lm-page">
        <Header />

        <main className="lm-main">
          <div className="lm-wrap">
            <header className="lm-head">
              <Stamp>Advance reader copy</Stamp>
              <h1 className="lm-title">{b.title}</h1>
              <p className="lm-label">A novel</p>
              <p className="lm-author">{b.author}</p>
              <p className="lm-label" style={{ marginTop: '0.75rem' }}>
                Uncorrected · build of {arc.build}
              </p>
            </header>

            <div className="lm-cta">
              <a href={arc.file} download className="ev-buy">
                Download the ARC (PDF)
              </a>
              <a href={arc.file} target="_blank" rel="noopener noreferrer" className="lm-essays">
                Read in your browser →
              </a>
              <p className="lm-arc-meta">
                {arc.pdfPages} pages · {arc.sizeLabel} · 6 × 9 in
              </p>
            </div>

            <section className="lm-arc-notice" aria-labelledby="lm-arc-terms-h">
              <h2 id="lm-arc-terms-h" className="lm-label">Before you read</h2>
              <p>
                This is an uncorrected advance reader draft, not yet copyedited. Please do not share the file, and do not
                quote from it publicly.
                {arc.embargoDate && <> Reviews and excerpts wait until {arc.embargoDate}.</>}
                {arc.reviewDeadline && <> Notes are most useful by {arc.reviewDeadline}.</>}
              </p>
            </section>

            <section className="lm-prose" style={{ marginTop: '4rem' }} aria-labelledby="lm-arc-how-h">
              <h2 id="lm-arc-how-h" className="lm-label lm-excerpt-title">How the book is set</h2>
              <p>
                The novel has three channels. Each section opens with a letter, and the text is aligned to match.
              </p>
              <ul className="lm-arc-channels">
                {arc.channelSetting.map((c) => (
                  <li key={c.letter}>
                    <span className="lm-letter">{c.letter}</span> {c.name}, {c.setting}
                  </li>
                ))}
              </ul>
              <p>
                Where the channels braid, names run inline. Margin notes are glosses and system readouts. Timestamps
                between rules give the time and place.
              </p>
            </section>

            <section style={{ marginTop: '5rem' }} aria-labelledby="lm-arc-contents-h">
              <h2 id="lm-arc-contents-h" className="lm-label lm-excerpt-title" style={{ textAlign: 'center' }}>
                Contents
              </h2>
              <p className="lm-arc-hint">
                Each title opens the PDF at that page. Page numbers are the printed ones; a PDF viewer counts{' '}
                {arc.pdfOffset} higher.
              </p>
              <ol className="lm-arc-contents">
                {arc.contents.map((c) => (
                  <React.Fragment key={`${c.numeral}-${c.title}-${c.page}`}>
                    <ContentsRow numeral={c.numeral} title={c.title} page={c.page} />
                    {c.parts?.map((p) => (
                      <ContentsRow key={p.title} numeral="" title={p.title} page={p.page} nested />
                    ))}
                  </React.Fragment>
                ))}
              </ol>
            </section>

            <section className="lm-prose" style={{ marginTop: '5rem' }} aria-labelledby="lm-arc-notes-h">
              <h2 id="lm-arc-notes-h" className="lm-label lm-excerpt-title">Send notes</h2>
              <p>
                Typos, continuity slips, and places where you lost the thread are all useful. Give the printed page
                number if you can.
              </p>
              <p>
                <a href={feedbackHref} className="lm-arc-link">Email feedback to {arc.feedbackEmail}</a>
              </p>
            </section>

            {arc.reviewLinks.length > 0 && (
              <section className="lm-prose" aria-labelledby="lm-arc-reviews-h">
                <h2 id="lm-arc-reviews-h" className="lm-label lm-excerpt-title">Post a review</h2>
                <ul className="lm-arc-list">
                  {arc.reviewLinks.map((r) => (
                    <li key={r.url}>
                      <a href={r.url} target="_blank" rel="noopener noreferrer" className="lm-arc-link">{r.label} →</a>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            <details className="lm-notes">
              <summary className="lm-label">Content notes</summary>
              <p>{b.contentNotes}</p>
            </details>

            <nav className="lm-cta" aria-label="More">
              <Link to={arc.bookPath} className="lm-essays">About the book →</Link>
              <a href={links.substack} target="_blank" rel="noopener noreferrer" className="lm-essays">
                {b.essaysLabel} →
              </a>
            </nav>

            <p className="lm-colophon">Advance reader draft. Not for sale, quotation, or distribution.</p>
          </div>
        </main>

        <Footer />
      </div>
    </>
  );
}
