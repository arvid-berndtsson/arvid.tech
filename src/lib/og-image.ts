import fs from "node:fs";
import path from "node:path";
import satori from "satori";
import sharp from "sharp";
import { siteConfig } from "../config/site";

const WIDTH = 1200;
const HEIGHT = 630;

function loadFont(weight: 500 | 700): Buffer {
  return fs.readFileSync(
    path.join(
      process.cwd(),
      `node_modules/@fontsource/inter/files/inter-latin-${weight}-normal.woff`,
    ),
  );
}

const fonts = ([500, 700] as const).map((weight) => ({
  name: "Inter",
  weight,
  style: "normal" as const,
  data: loadFont(weight),
}));

const logo = `data:image/svg+xml;base64,${fs
  .readFileSync(path.join(process.cwd(), "public/logo.svg"))
  .toString("base64")}`;

type Style = Record<string, string | number>;

function element(type: string, style: Style, children?: unknown, props = {}) {
  return { type, props: { style, children, ...props } };
}

/** Renders the image shown when a page is shared on social media. */
export async function renderOgImage(
  title: string,
  label: string,
): Promise<Buffer> {
  // The bundled Latin font has no glyph for the non-breaking hyphen.
  const text = title.replace(/\u2011/g, "-");
  const fontSize = text.length > 80 ? 52 : text.length > 45 ? 62 : 76;

  const tree = element(
    "div",
    {
      width: "100%",
      height: "100%",
      display: "flex",
      flexDirection: "column",
      boxSizing: "border-box",
      justifyContent: "space-between",
      padding: 72,
      backgroundColor: "#fafafa",
      borderBottom: "16px solid #f97316",
      fontFamily: "Inter",
      color: "#0a0a0a",
    },
    [
      element(
        "div",
        { display: "flex", fontSize: 30, fontWeight: 700, color: "#c2410c" },
        label,
      ),
      element(
        "div",
        {
          display: "flex",
          fontSize,
          fontWeight: 700,
          lineHeight: 1.15,
          letterSpacing: "-0.03em",
        },
        text,
      ),
      element(
        "div",
        {
          display: "flex",
          alignItems: "center",
          fontSize: 30,
          fontWeight: 500,
        },
        [
          element("img", { marginRight: 20 }, undefined, {
            src: logo,
            width: 56,
            height: 56,
          }),
          `${siteConfig.name}, arvid.tech`,
        ],
      ),
    ],
  );

  const svg = await satori(tree as Parameters<typeof satori>[0], {
    width: WIDTH,
    height: HEIGHT,
    fonts,
  });
  return sharp(Buffer.from(svg)).png({ palette: true }).toBuffer();
}
