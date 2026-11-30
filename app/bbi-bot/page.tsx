import type { Metadata } from 'next';
import BbiBotCaseStudy from '@/components/BbiBotCaseStudy';

const title = 'Case study: Bbi-bot, real-time production alerts in Slack';
const description =
  'How I brought KOIN production errors into Slack with Bbi-bot, then re-tuned alert rules to cut Critical alerts by about 40%.';

export const metadata: Metadata = {
  title: `${title} | Hana Kim`,
  description,
  alternates: { canonical: '/bbi-bot' },
  openGraph: {
    title,
    description,
    url: '/bbi-bot',
    type: 'article',
    images: [{ url: '/portfolio-images/bbi-bot-alert-fatigue.png', width: 1376, height: 768, alt: 'p95 latency graph with repeated alerts around a static 750 ms threshold' }],
  },
};

export default function BbiBotPage() {
  return <div className="portfolio-page" id="top">
    <header className="page-grid site-header">
      <a className="section-label home-link" href="/">Portfolio</a>
      <div className="header-content"><a className="name-link" href="/">Hana Kim</a></div>
    </header>
    <main id="main" className="page-grid case-study">
      <aside className="project-aside"><span className="section-label">KOIN · BCSD Lab</span></aside>
      <div className="case-content">
        <header className="case-header"><h1>{title}</h1></header>
        <BbiBotCaseStudy open />
        <p><a href="/#koin">See the full KOIN project</a></p>
      </div>
    </main>
  </div>;
}
