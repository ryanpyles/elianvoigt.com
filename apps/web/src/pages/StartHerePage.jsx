import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import { publishedWorks } from '@/data/catalogueData.js';
import { startHere } from '@/data/pressContent.js';

export default function StartHerePage() {
  return (
    <div className="voigt-brand min-h-screen bg-background">
      <Helmet>
        <title>Start Here — Elian Voigt</title>
        <meta name="description" content="New to Elian Voigt? Pick a first book by what you like to read." />
      </Helmet>
      <Header />
      <main className="max-w-3xl mx-auto px-6 pt-32 pb-24 space-y-10 font-prose text-lg leading-relaxed">
        <h1 className="font-serif text-5xl">Start here</h1>
        <p>The books stand alone. Choose the one that sounds like you.</p>
        {startHere.map(({ id, href, forYou }) => {
          const w = publishedWorks.find((b) => b.id === id);
          return (
            <article key={id} className="border-t border-border/30 pt-6 space-y-2">
              <h2 className="font-serif text-2xl"><Link className="underline underline-offset-4" to={href || `/catalogue/${id}`}>{w.title}</Link></h2>
              <p className="italic">{forYou}</p>
              <p className="text-base text-muted-foreground">{w.description}</p>
            </article>
          );
        })}
      </main>
      <Footer />
    </div>
  );
}
