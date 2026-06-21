// Dynamic Open Graph image — renders an on-brand 1200×630 preview per note.
// Runs on Vercel (Edge). Referenced by each generated page as og:image.
// Example: /api/og?title=Hello&brand=Shipdocs&accent=6d4aff&theme=light
import { ImageResponse } from "@vercel/og";

export const config = { runtime: "edge" };

// tiny hyperscript so we don't need JSX/a build step
const h = (type, style, children) => ({ type, props: { style, ...(children !== undefined ? { children } : {}) } });

export default function handler(req) {
  const { searchParams } = new URL(req.url);
  const title = (searchParams.get("title") || "Untitled").slice(0, 110);
  const brand = (searchParams.get("brand") || "").slice(0, 40);
  const desc = (searchParams.get("desc") || "").slice(0, 140);
  const accent = "#" + (searchParams.get("accent") || "16a34a").replace(/[^0-9a-fA-F]/g, "").slice(0, 6).padEnd(6, "0");
  const dark = searchParams.get("theme") === "dark";
  const bg = dark ? "#0a0b0d" : "#ffffff";
  const fg = dark ? "#f1f3f6" : "#14171f";
  const sub = dark ? "#9aa0ac" : "#5b616e";

  return new ImageResponse(
    h("div", {
      height: "100%", width: "100%", display: "flex", flexDirection: "column",
      justifyContent: "space-between", background: bg, padding: "80px", position: "relative",
      fontFamily: "sans-serif",
    }, [
      h("div", { position: "absolute", top: 0, left: 0, right: 0, height: "12px", display: "flex", background: accent }),
      h("div", {
        display: "flex", alignItems: "center", fontSize: "32px", fontWeight: 700, color: accent,
      }, (brand || "✦") + ""),
      h("div", { display: "flex", flexDirection: "column" }, [
        h("div", { display: "flex", fontSize: "72px", fontWeight: 800, color: fg, lineHeight: 1.05, letterSpacing: "-3px" }, title),
        desc ? h("div", { display: "flex", fontSize: "32px", color: sub, marginTop: "28px", lineHeight: 1.3 }, desc)
             : h("div", { display: "flex" }, ""),
      ]),
      h("div", { display: "flex", alignItems: "center", fontSize: "24px", color: sub }, "Made with MD Reader"),
    ]),
    { width: 1200, height: 630 }
  );
}
