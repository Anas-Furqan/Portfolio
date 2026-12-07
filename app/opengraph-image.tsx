import { ImageResponse } from 'next/og';

export const runtime = 'edge';

export const alt = 'Anas Furqan — Full Stack Developer';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: 80,
          background: '#0b0b0e',
          color: '#f4f4f5',
        }}
      >
        <div style={{ display: 'flex', width: 88, height: 88, borderRadius: 20, background: '#4f46e5', alignItems: 'center', justifyContent: 'center', fontSize: 38, fontWeight: 700, color: '#fff' }}>
          AF
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 84, fontWeight: 700, letterSpacing: -3 }}>Anas Furqan</div>
          <div style={{ fontSize: 36, color: '#a1a1aa', marginTop: 12 }}>Full Stack Developer · Karachi</div>
        </div>
        <div style={{ fontSize: 26, color: '#a5b4fc' }}>portfolio-anasfurqan.vercel.app</div>
      </div>
    ),
    size,
  );
}
