import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "HimiloX Technologies PLC";

const blade = "M0,-101 C12,-93 20,-77 13.5,-62 C10.5,-56 5.5,-52 0,-50.5 C-5.5,-52 -10,-57.5 -11.5,-64 C-13.5,-79 -8,-93 0,-101 Z";

export default function OG() {
  const spear = (r: number) => (
    <g transform={`rotate(${r})`}>
      <rect x="-4" y="-50" width="8" height="132" fill="#F7F4EC" stroke="#0E0F0C" strokeWidth="3.8" />
      <path d="M0,101 L-11,78 L0,84 L11,78 Z" fill="#F7F4EC" />
      <path d={blade} fill="#D3A02A" />
    </g>
  );
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "space-between", background: "#0E0F0C", padding: "80px 96px", color: "#F7F4EC" }}>
        <div style={{ display: "flex", flexDirection: "column", maxWidth: 640 }}>
          <div style={{ fontSize: 26, letterSpacing: 8, color: "#D3A02A" }}>HIMILOX TECHNOLOGIES PLC</div>
          <div style={{ fontSize: 66, lineHeight: 1.05, marginTop: 28, fontWeight: 700 }}>Where vision meets exponential engineering</div>
          <div style={{ fontSize: 26, marginTop: 28, color: "#A9A497" }}>Enterprise software · AI · ERP · Digital transformation</div>
        </div>
        <svg width="380" height="380" viewBox="-110 -110 220 220">
          <circle r="50" fill="none" stroke="#F7F4EC" strokeWidth="10" />
          <line x1="0" y1="-40" x2="0" y2="-25" stroke="#F7F4EC" strokeWidth="6" strokeLinecap="round" />
          <line x1="0" y1="25" x2="0" y2="40" stroke="#F7F4EC" strokeWidth="6" strokeLinecap="round" />
          <line x1="-40" y1="0" x2="-25" y2="0" stroke="#F7F4EC" strokeWidth="6" strokeLinecap="round" />
          <line x1="25" y1="0" x2="40" y2="0" stroke="#F7F4EC" strokeWidth="6" strokeLinecap="round" />
          {spear(-45)}
          {spear(45)}
          <circle r="10" fill="#D3A02A" stroke="#0E0F0C" strokeWidth="3.8" />
        </svg>
      </div>
    ),
    size,
  );
}
