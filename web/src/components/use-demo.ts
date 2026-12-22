"use client";
import { useEffect, useState } from "react";
import { readState, subscribe, tick, type DemoState } from "@/lib/satset-api";
export function useDemo() {
  const [state, setState] = useState<DemoState | null>(null);
  useEffect(() => {
    const refresh = () => setState(readState());
    refresh(); const unsubscribe = subscribe(refresh);
    const timer = window.setInterval(tick, 1500);
    return () => { unsubscribe(); window.clearInterval(timer); };
  }, []);
  return state;
}

