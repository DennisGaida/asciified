"use client";
import { createContext, useContext, useEffect, useState } from "react";
import { SUPPORTED_FONTS } from "./constants";

interface ProviderInterface {
  fonts: string[];
  fontsLoaded: boolean;
}

const FontsContext = createContext<ProviderInterface | null>(null);

const FontsProvider = ({ children }: any): any => {
  const [fonts, setFonts] = useState<string[]>([]);
  const [fontsLoaded, setFontsLoaded] = useState<boolean>(false);

  useEffect(() => {
    // There are problem with the 'Fraktur' font when converting to image
    setFonts(SUPPORTED_FONTS.slice(SUPPORTED_FONTS.indexOf("Fraktur")));
    setFontsLoaded(true);
  }, []);

  return (
    <FontsContext.Provider value={{ fonts: fonts, fontsLoaded: fontsLoaded }}>
      {children}
    </FontsContext.Provider>
  );
};

const useFonts = () => {
  const context = useContext(FontsContext);
  if (!context) {
    throw new Error("useFonts must be used within FontsProvider.");
  }
  return context;
};

export { FontsProvider, useFonts };
