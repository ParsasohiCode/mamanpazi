"use client";

import { useReducedMotion as useFramerReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

/** True when the user prefers less motion, or the device looks constrained. */
export function usePrefersReducedMotion() {
  const framerPreference = useFramerReducedMotion();
  const [lowPower, setLowPower] = useState(false);

  useEffect(() => {
    const connection = (
      navigator as Navigator & {
        connection?: { saveData?: boolean; effectiveType?: string };
      }
    ).connection;

    const saveData = Boolean(connection?.saveData);
    const slowNet =
      connection?.effectiveType === "2g" || connection?.effectiveType === "slow-2g";

    // Heuristic: fewer than 4 logical cores often correlates with weaker GPUs
    const weakCpu =
      typeof navigator.hardwareConcurrency === "number" &&
      navigator.hardwareConcurrency > 0 &&
      navigator.hardwareConcurrency < 4;

    setLowPower(saveData || slowNet || weakCpu);
  }, []);

  return Boolean(framerPreference) || lowPower;
}

export function useWebGLSupport() {
  const [supported, setSupported] = useState(true);

  useEffect(() => {
    try {
      const canvas = document.createElement("canvas");
      const gl =
        canvas.getContext("webgl") || canvas.getContext("experimental-webgl");
      setSupported(Boolean(gl));
    } catch {
      setSupported(false);
    }
  }, []);

  return supported;
}
