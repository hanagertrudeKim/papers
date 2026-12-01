import type { Metadata } from 'next';

const title = 'Front-end for 5 platforms at BCSD Lab';
const description =
  'I contributed front-end code to five BCSD Lab platforms between Sep 2022 and May 2024, with 76 merged pull requests in React and TypeScript.';
const allPrsUrl = 'https://github.com/search?q=author%3AhanagertrudeKim+org%3ABCSDLab+is%3Apr+is%3Amerged&type=pullrequests';

export const metadata: Metadata = {
  title: `${title} | Hana Kim`,
  description,
  alternates: { canonical: '/bcsd-lab' },
  openGraph: { title, description, url: '/bcsd-lab', type: 'article' },
};

type Pr = { repo: string; n: number; what: string };
const platforms: { name: string; who: string; url?: string; prs: number; highlights: Pr[] }[] = [
  {
    name: 'KOIN', who: 'Campus information web app for KOREATECH students', url: 'https://koreatech.in', prs: 19,
    highlights: [
      { repo: 'KOIN_WEB_RECODE', n: 104, what: 'Unified the error convention' },
      { repo: 'KOIN_WEB_RECODE', n: 154, what: 'Client-side error handling' },
      { repo: 'KOIN_WEB_RECODE', n: 232, what: 'Timetable state migration from Recoil to Zustand' },
    ],
  },
  {
    name: 'KOIN Owner', who: 'Web app for store owners near campus', url: 'https://owner.koreatech.in', prs: 7,
    highlights: [
      { repo: 'KOIN_OWNER_WEB', n: 214, what: 'Applied the shared error convention' },
      { repo: 'KOIN_OWNER_WEB', n: 11, what: 'Login API changes with error handling' },
    ],
  },
  {
    name: 'KOIN Admin', who: 'Internal admin console for the KOIN team', prs: 24,
    highlights: [
      { repo: 'KOIN_ADMIN_V2', n: 5, what: 'Form and back-navigation components (CustomForm)' },
      { repo: 'KOIN_ADMIN_V2', n: 11, what: 'Reusable upload component' },
    ],
  },
  { name: 'JJBAKSA (쩝쩝박사)', who: 'Campus community web app for students', prs: 24, highlights: [] },
  { name: 'BCSD Lab website', who: 'The club’s public homepage', prs: 2, highlights: [] },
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
        {platforms.map(p => <section key={p.name} style={{ marginTop: 28 }}>
          <h2>{p.url ? <a href={p.url}>{p.name}</a> : p.name}</h2>
          <p>{p.who} · {p.prs} merged PRs</p>
          {p.highlights.length > 0 && <ul>{p.highlights.map(h => <li key={`${h.repo}-${h.n}`}><a href={`https://github.com/BCSDLab/${h.repo}/pull/${h.n}`}>#{h.n}</a> {h.what}</li>)}</ul>}
        </section>)}
        <p style={{ marginTop: 28 }}><a href={allPrsUrl}>See all 76 merged PRs on GitHub</a> · <a href="/bbi-bot">Case study: Bbi-bot</a></p>
      </div>
    </main>
  </div>;
}
