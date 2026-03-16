import React, { createContext, useContext, useState } from "react";

type Period = "hoje" | "7d" | "30d";

interface FilterContextType {
  period: Period;
  setPeriod: (p: Period) => void;
  municipioId: string;
  setMunicipioId: (id: string) => void;
}

const FilterContext = createContext<FilterContextType | undefined>(undefined);

export function FilterProvider({ children }: { children: React.ReactNode }) {
  const [period, setPeriod] = useState<Period>("30d");
  const [municipioId, setMunicipioId] = useState<string>("mun-1");

  return (
    <FilterContext.Provider value={{ period, setPeriod, municipioId, setMunicipioId }}>
      {children}
    </FilterContext.Provider>
  );
}

export function useFilter() {
  const ctx = useContext(FilterContext);
  if (!ctx) throw new Error("useFilter must be used within FilterProvider");
  return ctx;
}
