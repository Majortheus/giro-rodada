"use client";

import { useEffect, useState } from "react";
import { initMocks } from "@/mocks/init";

export function MswProvider({ children }: { children: React.ReactNode }) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    void initMocks().then(() => {
      setReady(true);
    });
  }, []);

  if (!ready) {
    return null;
  }

  return children;
}
