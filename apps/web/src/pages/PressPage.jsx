import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import { publishedWorks } from '@/data/catalogueData.js';
import { links } from '@/data/siteContent.js';
import { pressBio, interviewTopics } from '@/data/pressContent.js';

const mail = (subject) => `mailto:${links.pressEmail}?subject=${encodeURIComponent(subject)}`;
const fmt = (work, key) => work.formats.find((f) => f.key === key)?.value;

export default function PressPage() {
  return (
    <div className="voigt-brand min-h-screen bg-background">
      <Helmet>
        <title>Press — Elian Voigt</title>
        <meta name="description" content="Author biography, book details, cover downloads and review copies for Elian Voigt." />
      </Helmet>
      <Header />
      <main className="max-w-3xl mx-auto px-6 pt-32 pb-24 space-y-12 font-prose text-lg leading-relaxed">
        <h1 className="font-serif text-5xl">Press</h1>

        <section className="space-y-4">
          <h2 className="font-serif text-2xl">Biography</h2>
          <p>{pressBio}</p>
          <p><a className="underline underline-offset-4" href="/press/elian-voigt-media-kit.zip" download>Download the media kit (ZIP: biography, book list, covers)</a></p>
        </section>

        <section className="space-y-4">
          <h2 className="font-serif text-2xl">Review copies and interviews</h2>
          <p>Write with your outlet, deadline and the title you want.</p>
          <p>Advance reader copies of <Link className="underline underline-offset-4" to="/books/liminal-18-17">Liminal 18:17</Link> are available.</p>
          <p className="flex flex-wrap gap-6">
            <a className="underline underline-offset-4" href={mail('Review copy request — Elian Voigt')}>Request a review copy</a>
            <a className="underline underline-offset-4" href={mail('Press / interview request — Elian Voigt')}>Request an interview</a>
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="font-serif text-2xl">Interview topics</h2>
          <ul className="list-disc pl-6">{interviewTopics.map((t) => <li key={t}>{t}</li>)}</ul>
        </section>

        <section className="space-y-6">
          <h2 className="font-serif text-2xl">Books in print</h2>
          <p><a className="underline underline-offset-4" href="https://www.amazon.com/author/elian-voigt" target="_blank" rel="noopener noreferrer">Elian Voigt on Amazon</a></p>
          {publishedWorks.map((w) => (
            <article key={w.id} className="border-t border-border/30 pt-4 space-y-2">
              <h3 className="font-serif text-xl"><Link className="underline underline-offset-4" to={`/catalogue/${w.id}`}>{w.title}</Link></h3>
              <p className="text-base text-muted-foreground">{w.genre} · {fmt(w, 'FORMAT')} · ISBN {fmt(w, 'ISBN')}</p>
              <p className="text-base">{w.description}</p>
              <p><a className="text-base underline underline-offset-4" href={w.coverImage} target="_blank" rel="noopener noreferrer">Open the {w.title} cover image</a></p>
            </article>
          ))}
        </section>
      </main>
      <Footer />
    </div>
  );
}
