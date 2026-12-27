import { ImageResponse } from 'next/og';

/** Draws the app icon at any size, so every icon comes from one design. */
export function renderIcon(size: number): ImageResponse {
  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #5e0713, #0c0c0d)',
        color: '#f1ecec',
        // Small enough to survive Android's circular crop.
        fontSize: size * 0.38,
      }}>
      AH
    </div>,
    { width: size, height: size },
  );
}
