/** @edit-guide Signal completed React hydration to the same-origin staff preview. No content or storage is read on public pages. */
"use client";
import { useEffect } from "react";
export function PreviewReady() {
  useEffect(() => {
    if (window.parent !== window)
      document.documentElement.dataset.victoryPreviewReady = "true";
  }, []);
  return null;
}
