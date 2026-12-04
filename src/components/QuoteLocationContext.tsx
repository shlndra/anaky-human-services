"use client";

import { createContext, useCallback, useContext, useState } from "react";

interface QuoteLocationContextValue {
  selectedLocation: string;
  selectLocationAndScroll: (location: string) => void;
  setSelectedLocation: (location: string) => void;
}

const QuoteLocationContext = createContext<QuoteLocationContextValue | null>(
  null
);

export function QuoteLocationProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [selectedLocation, setSelectedLocation] = useState<string>(
    "Maple Heights, OH"
  );

  const selectLocationAndScroll = useCallback((location: string) => {
    setSelectedLocation(location);
    const quoteEl = document.getElementById("quote");
    if (quoteEl) {
      quoteEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  return (
    <QuoteLocationContext.Provider
      value={{
        selectedLocation,
        selectLocationAndScroll,
        setSelectedLocation,
      }}
    >
      {children}
    </QuoteLocationContext.Provider>
  );
}

export function useQuoteLocation() {
  const ctx = useContext(QuoteLocationContext);
  if (!ctx) {
    throw new Error(
      "useQuoteLocation must be used within QuoteLocationProvider"
    );
  }
  return ctx;
}
