"use client";

import { useReducedMotion as useFramerReducedMotion } from "framer-motion";
import { useSyncExternalStore } from "react";

function subscribeLowPower(onStoreChange: () => void) {
  const connection = (
    navigator as Navigator & {
      connection?: EventTarget & {
        saveData?: boolean;
        effectiveType?: string;
      };
    }
  ).connection;

  connection?.addEventListener?.("change", onStoreChange);
  return () => connection?.removeEventListener?.("change", onStoreChange);
}

function getLowPowerSnapshot() {
  const connection = (
    navigator as Navigator & {
      connection?: { saveData?: boolean; effectiveType?: string };
    }
  ).connection;

  const saveData = Boolean(connection?.saveData);
  const slowNet =
    connection?.effectiveType === "2g" ||
    connection?.effectiveType === "slow-2g";
  const weakCpu =
    typeof navigator.hardwareConcurrency === "number" &&
    navigator.hardwareConcurrency > 0 &&
    navigator.hardwareConcurrency < 4;

  return saveData || slowNet || weakCpu;
}

/** True when the user prefers less motion, or the device looks constrained. */
export function usePrefersReducedMotion() {
  const framerPreference = useFramerReducedMotion();
  const lowPower = useSyncExternalStore(
    subscribeLowPower,
    getLowPowerSnapshot,
    () => false,
  );

  return Boolean(framerPreference) || lowPower;
}

const LITE_QUERY = "(max-width: 768px), (pointer: coarse)";

function subscribeLite(onStoreChange: () => void) {
  const mq = window.matchMedia(LITE_QUERY);
  mq.addEventListener("change", onStoreChange);
  return () => mq.removeEventListener("change", onStoreChange);
}

function getLiteSnapshot() {
  return window.matchMedia(LITE_QUERY).matches;
}

/**
 * Skip expensive scroll filters (blur) on narrow / touch-first viewports.
 * Feature-preserving: scale + opacity still run.
 */
export function useLiteScrollEffects() {
  const reduced = usePrefersReducedMotion();
  const lite = useSyncExternalStore(subscribeLite, getLiteSnapshot, () => true);
  return reduced || lite;
}

let webglCached: boolean | null = null;

function getWebGLSnapshot() {
  if (webglCached !== null) return webglCached;
  try {
    const canvas = document.createElement("canvas");
    const gl =
      canvas.getContext("webgl") || canvas.getContext("experimental-webgl");
    webglCached = Boolean(gl);
  } catch {
    webglCached = false;
  }
  return webglCached;
}

export function useWebGLSupport() {
  return useSyncExternalStore(
    () => () => {},
    getWebGLSnapshot,
    () => true,
  );
}
