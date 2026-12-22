import { ImageResponse } from "next/og";
export const alt =
  "Micheal Taiwo-Ogunyade — Software Engineering student at Chrisland University";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function Image() {
  return new ImageResponse(
    <div
      style={{
        background: "#090909",
        color: "#ffffff",
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        padding: 80,
        justifyContent: "space-between",
      }}
    >
      <div style={{ color: "#ff6569", fontSize: 24 }}>
        MTO / IDEAS INTO STRUCTURE
      </div>
      <div style={{ fontSize: 75, letterSpacing: -4 }}>
        Micheal Taiwo-Ogunyade
      </div>
      <div style={{ fontSize: 27 }}>
        Software Engineering student · Chrisland University
      </div>
    </div>,
    size,
  );
}
