import { ImageResponse } from "next/og";

export const alt = "FARDIN.DEV — Multidisciplinary Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "58px", backgroundColor: "#F4F0E8", color: "#111111", border: "12px solid #111111", fontFamily: "Arial" }}>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 28, fontWeight: 700 }}><span>FARDIN.DEV</span><span style={{ backgroundColor: "#D4FF33", padding: "10px 16px" }}>CONTROL / BUILD / RESEARCH</span></div>
      <div style={{ display: "flex", flexDirection: "column" }}><div style={{ display: "flex", flexDirection: "column", fontSize: 76, lineHeight: 1, fontWeight: 800, maxWidth: 900 }}><span>Leading teams.</span><span>Engineering useful systems.</span></div><div style={{ marginTop: 28, fontSize: 26 }}>Project leadership · Web apps · Applied AI · Research · Software engineering</div></div>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 24, fontWeight: 700 }}><span>FARDIN / DHAKA / UTC+6</span><span>FARDIN.DEV ↗</span></div>
    </div>,
    { ...size },
  );
}
