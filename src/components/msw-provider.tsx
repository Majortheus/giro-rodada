"use client";

import { useEffect } from "react";
import { initMocks } from "@/mocks/init";

export function MswProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    void initMocks();
  }, []);

  return children;
}
