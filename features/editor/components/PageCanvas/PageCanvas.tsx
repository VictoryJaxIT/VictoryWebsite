/** @edit-guide Same-origin page preview. All overlays stay in this iframe; public routes never read editor storage. */
"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { apply, inspect, type Entry } from "../../lib/preview";
import type { PageEdits, Target } from "../../lib/model";
export function PageCanvas({
  route,
  page,
  mode,
  width,
  onTargets,
  onSelect,
  onWarnings,
}: {
  route: string;
  page?: PageEdits;
  mode: string;
  width: number;
  onTargets: (targets: Target[]) => void;
  onSelect: (target: Target) => void;
  onWarnings: (warnings: string[]) => void;
}) {
  const [readyRoute, setReadyRoute] = useState("");
  const frame = useRef<HTMLIFrameElement>(null);
  const entries = useRef<Entry[]>([]);
  const latest = useRef({ page, mode, onTargets, onSelect, onWarnings });
  useEffect(() => {
    latest.current = { page, mode, onTargets, onSelect, onWarnings };
    onWarnings(apply(entries.current, page, mode === "edit"));
    if (frame.current?.contentDocument && page?.title)
      frame.current.contentDocument.title = page.title;
  }, [page, mode, onTargets, onSelect, onWarnings]);
  const loaded = useCallback(() => {
    if (entries.current.length) return;
    const doc = frame.current?.contentDocument;
    if (!doc || doc.documentElement.dataset.victoryPreviewReady !== "true")
      return;
    entries.current = inspect(doc);
    setReadyRoute(route);
    latest.current.onTargets(entries.current.map((e) => e.target));
    latest.current.onWarnings(
      apply(
        entries.current,
        latest.current.page,
        latest.current.mode === "edit",
      ),
    );
    doc.addEventListener(
      "click",
      (event) => {
        const element = event.target as Element;
        if (element.closest("a,button,form")) {
          event.preventDefault();
          event.stopPropagation();
        }
        if (latest.current.mode !== "edit") return;
        const chosen = element.closest(
          "[data-editor-key]",
        ) as HTMLElement | null;
        const entry = entries.current.find(
          (e) => e.target.key === chosen?.dataset.editorKey,
        );
        if (entry) {
          event.preventDefault();
          event.stopPropagation();
          latest.current.onSelect(entry.target);
        }
      },
      true,
    );
    doc.addEventListener("submit", (event) => event.preventDefault(), true);
  }, [route]);
  useEffect(() => {
    entries.current = [];
    const timer = window.setInterval(() => {
      if (
        !entries.current.length &&
        frame.current?.contentDocument?.querySelector("main h1, main h2")
      )
        loaded();
    }, 250);
    return () => window.clearInterval(timer);
  }, [route, loaded]);
  return (
    <div className="tw:overflow-auto tw:rounded-xl tw:border tw:border-slate-300 tw:bg-slate-200">
      <iframe
        key={route}
        ref={frame}
        title="Page preview"
        src={route}
        sandbox="allow-scripts allow-same-origin"
        onLoad={loaded}
        style={{
          pointerEvents: readyRoute === route ? "auto" : "none",
          width,
          maxWidth: "100%",
          height: 760,
          display: "block",
          margin: "auto",
          border: 0,
          background: "white",
        }}
      />
    </div>
  );
}
