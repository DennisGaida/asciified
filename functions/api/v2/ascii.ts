import figlet from "figlet";
import { FONT_LOADERS } from "../../_fonts.generated";

const MAX_TEXT_LENGTH = 200;

export const onRequestGet = async ({ request }: { request: Request }) => {
  const { searchParams } = new URL(request.url);
  const text = searchParams.get("text");
  const requested = searchParams.get("font") ?? "";

  if (!text) {
    return new Response("Missing 'text' parameter\n", { status: 400 });
  }
  if (text.length > MAX_TEXT_LENGTH) {
    return new Response(`'text' exceeds ${MAX_TEXT_LENGTH} characters\n`, {
      status: 413,
    });
  }

  const fontName = Object.hasOwn(FONT_LOADERS, requested)
    ? requested
    : "Standard";

  try {
    const font = await FONT_LOADERS[fontName]();
    figlet.parseFont(fontName, font.default);
    // Handle RTL fonts by reversing the input text
    const input = fontName === "Ivrit" ? text.split("").reverse().join("") : text;
    const out = await figlet.text(input, {
      font: fontName as figlet.FontName,
      horizontalLayout: "default",
      width: 420,
      whitespaceBreak: true,
    });
    return new Response(out, {
      headers: {
        "content-type": "text/plain; charset=utf-8",
        "x-content-type-options": "nosniff",
      },
    });
  } catch (e) {
    console.error("An error occurred in /api/v2/ascii", e);
    return new Response("Internal error\n", { status: 500 });
  }
};
