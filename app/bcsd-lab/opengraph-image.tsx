import { ImageResponse } from 'next/og';

export const alt = '76 merged pull requests at BCSD Lab';
export const size = { width: 1200, height: 627 };
export const contentType = 'image/png';

export default function Image() {
  return new ImageResponse(
    <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '0 96px', background: '#fafaf9', color: '#1c1c1c' }}>
      <div style={{ display: 'flex', fontSize: 24, color: '#8a8a8a', letterSpacing: 1 }}>BCSD Lab · 2022 – 2024</div>
      <div style={{ display: 'flex', fontSize: 52, marginTop: 18 }}>76 merged pull requests</div>
      <div style={{ display: 'flex', width: 64, height: 2, background: '#c8c8c8', marginTop: 32 }} />
    </div>,
    size,
  );
}
