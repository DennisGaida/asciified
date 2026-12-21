import { FONT_LOADERS } from "../../_fonts.generated";

export const onRequestGet = async () =>
  Response.json(
    { fonts: Object.keys(FONT_LOADERS) },
    { headers: { "x-content-type-options": "nosniff" } }
  );
