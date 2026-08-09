import { MetadataRoute } from "next"

export const dynamic = "force-static"

const manifest = (): MetadataRoute.Manifest => ({
  name: "humming-renote | 鼻歌を楽譜にするアプリ",
  short_name: "humming-renote",
  description:
    "鼻歌を録音するだけでAIが音程を解析し、五線譜に自動採譜するWebアプリ。",
  start_url: "/",
  display: "standalone",
  background_color: "#14161c",
  theme_color: "#14161c",
  icons: [
    {
      src: "/icon",
      sizes: "32x32",
      type: "image/png",
    },
  ],
})

export default manifest
