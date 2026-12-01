import { ImageResponse } from 'next/og';

export const alt = '76 merged pull requests at BCSD Lab, by repository';
export const size = { width: 1200, height: 627 };
export const contentType = 'image/png';

const repos: [string, number][] = [
  ['KOIN_ADMIN_V2', 24],
  ['JJBAKSA_FRONT_END', 24],
  ['KOIN_WEB_RECODE', 17],
  ['KOIN_OWNER_WEB', 7],
  ['Other BCSD Lab repos', 4],
];

export default function Image() {
  return new ImageResponse(
    <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', padding: '64px 72px', background: '#ffffff', color: '#111111', fontFamily: 'monospace' }}>
      <div style={{ display: 'flex', fontSize: 26, color: '#666666' }}>Hana Kim · BCSD Lab · Sep 2022 – May 2024</div>
      <div style={{ display: 'flex', fontSize: 72, fontWeight: 700, marginTop: 20 }}>76 merged pull requests</div>
      <div style={{ display: 'flex', flexDirection: 'column', marginTop: 44, gap: 18 }}>
        {repos.map(([name, n]) => (
          <div key={name} style={{ display: 'flex', alignItems: 'center', fontSize: 28 }}>
            <div style={{ display: 'flex', width: 380 }}>{name}</div>
            <div style={{ width: n * 24, height: 26, background: '#111111' }} />
            <div style={{ display: 'flex', marginLeft: 16 }}>{n}</div>
          </div>
        ))}
      </div>
    </div>,
    size,
  );
}
