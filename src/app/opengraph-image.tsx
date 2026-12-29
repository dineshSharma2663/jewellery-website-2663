import { ImageResponse } from "next/og";
import { jharokhaPath } from "@/components/art/jharokha";
import { site } from "@/config/site";
import { themes } from "@/config/themes";

export const alt = `${site.name}, ${site.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Default share card (WhatsApp, Instagram, etc.), drawn from the brand config. */
export default function OpengraphImage() {
  const { feature, onFeature, featureMetal } = themes[site.theme].light;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: feature, color: onFeature, padding: 80, position: "relative", fontFamily: "serif" }}>
        <svg width="400" height="500" viewBox="0 0 400 500" style={{ position: "absolute", right: 90, bottom: 65 }}>
          <path d={jharokhaPath} stroke={featureMetal} strokeWidth="2" fill="none" />
        </svg>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: 640 }}>
          <div style={{ fontSize: 34, color: featureMetal, display: "flex" }}>{site.name}</div>
          <div style={{ fontSize: 80, lineHeight: 1.04, display: "flex" }}>Jewellery that becomes family history</div>
          <div style={{ fontSize: 26, opacity: 0.75, display: "flex" }}>{site.tagline}</div>
        </div>
      </div>
    ),
    size,
  );
}
