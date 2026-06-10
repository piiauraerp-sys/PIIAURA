"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";
import { DemoModal } from "@/components/DemoModal";

type DemoModalContextValue = {
  openDemo: () => void;
  closeDemo: () => void;
};

const DemoModalContext = createContext<DemoModalContextValue | null>(null);

export function DemoModalProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);

  const openDemo = useCallback(() => setOpen(true), []);
  const closeDemo = useCallback(() => setOpen(false), []);

  const value = useMemo(
    () => ({ openDemo, closeDemo }),
    [openDemo, closeDemo],
  );

  return (
    <DemoModalContext.Provider value={value}>
      {children}
      <DemoModal open={open} onOpenChange={setOpen} />
    </DemoModalContext.Provider>
  );
}

export function useDemoModal() {
  const context = useContext(DemoModalContext);
  if (!context) {
    throw new Error("useDemoModal must be used within DemoModalProvider");
  }
  return context;
}
