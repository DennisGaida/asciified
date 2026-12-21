import { SUPPORTED_FONTS } from "../../../src/app/constants";

export const onRequestGet = async () => Response.json({ fonts: SUPPORTED_FONTS });
