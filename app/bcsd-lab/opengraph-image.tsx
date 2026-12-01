import { ImageResponse } from 'next/og';

export const alt = 'BCSD Lab logo with the text: Front-end for 5 platforms';
export const size = { width: 1200, height: 627 };
export const contentType = 'image/png';

const LOGO = 'https://avatars.githubusercontent.com/u/17200116?s=460&v=4';

export default function Image() {
  return new ImageResponse(
    <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', padding: '0 96px', background: '#fafaf9', color: '#1c1c1c' }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={LOGO} width={200} height={200} alt="" style={{ borderRadius: 28 }} />
      <div style={{ display: 'flex', flexDirection: 'column', marginLeft: 64 }}>
        <div style={{ display: 'flex', fontSize: 26, color: '#8a8a8a' }}>BCSD Lab · 2022 – 2024</div>
        <div style={{ display: 'flex', fontSize: 56, marginTop: 14 }}>Front-end for 5 platforms</div>
        <div style={{ display: 'flex', fontSize: 26, color: '#555555', marginTop: 18 }}>76 merged pull requests</div>
      </div>
    </div>,
    size,
  );
}
