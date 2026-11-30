import type { Metadata } from 'next';

const title = '76 merged pull requests at BCSD Lab';
const description =
  'My merged front-end PRs across BCSD Lab repos (Sep 2022 – May 2024): error-handling conventions, API validation, the Recoil-to-Zustand migration, and reusable form components.';
const allPrsUrl = 'https://github.com/search?q=author%3AhanagertrudeKim+org%3ABCSDLab+is%3Apr+is%3Amerged&type=pullrequests';

export const metadata: Metadata = {
  title: `${title} | Hana Kim`,
  description,
  alternates: { canonical: '/bcsd-lab' },
  openGraph: { title, description, url: '/bcsd-lab', type: 'article' },
};

const repos = [
  ['KOIN_ADMIN_V2', 24],
  ['JJBAKSA_FRONT_END', 24],
  ['KOIN_WEB_RECODE', 17],
  ['KOIN_OWNER_WEB', 7],
  ['PAGE_BCSDLAB', 2],
  ['KOIN_WEB', 1],
  ['FRONT_KOIN_LIBRARY', 1],
] as const;

const highlights = [
  { repo: 'KOIN_WEB_RECODE', n: 104, what: 'Unified the error convention for the KOIN web app' },
  { repo: 'KOIN_OWNER_WEB', n: 214, what: 'Applied the same error convention to the owner web app' },
  { repo: 'KOIN_WEB_RECODE', n: 154, what: 'Client-side error handling' },
  { repo: 'KOIN_OWNER_WEB', n: 11, what: 'Login API changes with error handling' },
  { repo: 'KOIN_ADMIN_V2', n: 5, what: 'Form and back-navigation components (CustomForm)' },
  { repo: 'KOIN_ADMIN_V2', n: 11, what: 'Reusable upload component' },
  { repo: 'KOIN_WEB_RECODE', n: 232, what: 'Timetable state migration from Recoil to Zustand' },
];

export default function BcsdLabPage() {
  return <div className="portfolio-page" id="top">
    <header className="page-grid site-header">
      <a className="section-label home-link" href="/">Portfolio</a>
      <div className="header-content"><a className="name-link" href="/">Hana Kim</a></div>
    </header>
    <main id="main" className="page-grid case-study">
      <aside className="project-aside"><span className="section-label">BCSD Lab</span></aside>
      <div className="case-content">
        <header className="case-header"><h1>{title}</h1></header>
        <p className="project-intro">{description}</p>
        <p><a href={allPrsUrl}>See all 76 on GitHub</a></p>
        <h2>Selected pull requests</h2>
        <ul>{highlights.map(h => <li key={`${h.repo}-${h.n}`}><a href={`https://github.com/BCSDLab/${h.repo}/pull/${h.n}`}>{h.repo} #{h.n}</a>: {h.what}</li>)}</ul>
        <h2>By repository</h2>
        <ul>{repos.map(([name, count]) => <li key={name}>{name}: {count}</li>)}</ul>
        <p><a href="/bbi-bot">Case study: Bbi-bot</a> · <a href="/#koin">KOIN project</a></p>
      </div>
    </main>
  </div>;
}
