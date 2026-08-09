import { ImageResponse } from "next/og"

export const dynamic = "force-static"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

const OpengraphImage = () =>
  new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "#14161c",
          color: "#e2c078",
        }}
      >
        <div style={{ fontSize: 140, display: "flex" }}>♪</div>
        <div style={{ fontSize: 64, fontWeight: 700, letterSpacing: 4 }}>
          humming-renote
        </div>
        <div style={{ fontSize: 28, color: "#c7c9d1", marginTop: 16 }}>
          鼻歌を楽譜にするアプリ
        </div>
      </div>
    ),
    { ...size }
  )

export default OpengraphImage
