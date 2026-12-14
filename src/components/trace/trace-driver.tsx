"use client";

import { useEffect } from "react";
import { spans } from "@/content/profile";
import { startTrace } from "@/lib/trace-store";

/** Mounts the single scroll listener that feeds the rail and header. */
export function TraceDriver() {
  useEffect(() => startTrace(spans.map((s) => s.id)), []);
  return null;
}
