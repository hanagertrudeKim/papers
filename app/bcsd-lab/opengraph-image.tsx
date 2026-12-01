import { ImageResponse } from 'next/og';

export const alt = 'Hana Kim, BCSD Lab: front-end for 5 platforms, 76 merged pull requests, 2022 to 2024';
export const size = { width: 1200, height: 627 };
export const contentType = 'image/png';

const LOGO = 'https://avatars.githubusercontent.com/u/17200116?s=460&v=4';
const ACCENT = '#6E56CF';

const stats: [string, string][] = [
  ['5', 'Platforms'],
  ['76', 'Merged PRs'],
  ['2022–24', 'React · TypeScript'],
];
const platforms = ['KOIN', 'KOIN Owner', 'KOIN Admin', 'JJBAKSA', 'BCSD Lab site'];

export default function Image() {
  return new ImageResponse(
    <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', background: '#ffffff', color: '#0f172a' }}>
      <div style={{ display: 'flex', height: 8, background: ACCENT }} />
      <div style={{ display: 'flex', flex: 1, flexDirection: 'column', padding: '56px 80px 48px' }}>
        <div style={{ display: 'flex', alignItems: 'center' }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={LOGO} width={88} height={88} alt="" style={{ borderRadius: 16, border: '1px solid #e2e8f0' }} />
          <div style={{ display: 'flex', flexDirection: 'column', marginLeft: 24 }}>
            <div style={{ display: 'flex', fontSize: 30, fontWeight: 700 }}>BCSD Lab</div>
            <div style={{ display: 'flex', fontSize: 22, color: '#64748b', marginTop: 4 }}>Software Engineer (Front-end) · Hana Kim</div>
          </div>
        </div>
        <div style={{ display: 'flex', fontSize: 60, fontWeight: 700, letterSpacing: -1, marginTop: 44 }}>Front-end engineering across 5 platforms</div>
        <div style={{ display: 'flex', marginTop: 40 }}>
          {stats.map(([value, label], i) => (
            <div key={label} style={{ display: 'flex', flexDirection: 'column', paddingLeft: i === 0 ? 0 : 40, marginLeft: i === 0 ? 0 : 40, borderLeft: i === 0 ? 'none' : '1px solid #e2e8f0' }}>
              <div style={{ display: 'flex', fontSize: 44, fontWeight: 700, color: ACCENT }}>{value}</div>
              <div style={{ display: 'flex', fontSize: 20, color: '#64748b', marginTop: 4 }}>{label}</div>
            </div>
          ))}
        </div>
        <div style={{ display: 'flex', marginTop: 'auto', paddingTop: 24, borderTop: '1px solid #e2e8f0', fontSize: 20, color: '#475569' }}>
          {platforms.join('   ·   ')}
        </div>
      </div>
    </div>,
    size,
  );
}
