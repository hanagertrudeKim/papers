import { ImageResponse } from 'next/og';

export const alt = 'Front-end contributions to 5 BCSD Lab platforms';
export const size = { width: 1200, height: 627 };
export const contentType = 'image/png';

const platforms = ['KOIN (students)', 'KOIN Owner', 'KOIN Admin', 'JJBAKSA', 'BCSD Lab site'];

export default function Image() {
  return new ImageResponse(
    <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '0 96px', background: '#fafaf9', color: '#1c1c1c' }}>
      <div style={{ display: 'flex', fontSize: 24, color: '#8a8a8a', letterSpacing: 1 }}>BCSD Lab · 2022 – 2024 · 76 merged PRs</div>
      <div style={{ display: 'flex', fontSize: 52, marginTop: 18 }}>Front-end for 5 platforms</div>
      <div style={{ display: 'flex', width: 64, height: 2, background: '#c8c8c8', marginTop: 32 }} />
      <div style={{ display: 'flex', fontSize: 26, color: '#555555', marginTop: 32 }}>{platforms.join('   ·   ')}</div>
    </div>,
    size,
  );
}
