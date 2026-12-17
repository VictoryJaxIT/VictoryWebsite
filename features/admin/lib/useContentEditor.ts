/**
 * @edit-guide
 * Load, edit, check and publish one editable site section from a dashboard page.
 * Validation rules are shared with the server in lib/site-content/normalize.ts.
 */
"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  contentProblems,
  invalidLinks,
  normalizeContent,
} from "@/lib/site-content/normalize";
import type { SiteContentKey, SiteContentMap } from "@/types/site-content";
import { api, ApiError, errorMessage } from "./api";

type Saved<K extends SiteContentKey> = {
  data: SiteContentMap[K];
  updatedAt: string | null;
  updatedBy: string | null;
};

export function useContentEditor<K extends SiteContentKey>(key: K) {
  const [saved, setSaved] = useState<Saved<K> | null>(null);
  const [draft, setDraft] = useState<SiteContentMap[K] | null>(null);
  const [loadError, setLoadError] = useState("");
  const [saveError, setSaveError] = useState("");
  const [saving, setSaving] = useState(false);
  const [justSaved, setJustSaved] = useState(false);

  const fetchSaved = useCallback(
    () =>
      api<Saved<K>>(`/api/admin/content/${key}`).then(
        (result) => {
          setSaved(result);
          setDraft(structuredClone(result.data));
          setLoadError("");
        },
        (error) => setLoadError(errorMessage(error)),
      ),
    [key],
  );

  useEffect(() => {
    void fetchSaved();
  }, [fetchSaved]);

  const dirty = useMemo(
    () =>
      !!saved &&
      !!draft &&
      JSON.stringify(saved.data) !== JSON.stringify(draft),
    [saved, draft],
  );

  const problems = useMemo(() => {
    if (!draft) return [];
    return [
      ...invalidLinks(draft),
      ...contentProblems(key, normalizeContent(key, draft, draft)),
    ];
  }, [draft, key]);

  async function save() {
    if (!draft) return;
    setSaving(true);
    setSaveError("");
    try {
      const result = await api<Saved<K>>(`/api/admin/content/${key}`, {
        method: "PUT",
        body: JSON.stringify(draft),
      });
      setSaved(result);
      setDraft(structuredClone(result.data));
      setJustSaved(true);
      window.setTimeout(() => setJustSaved(false), 6000);
    } catch (error) {
      setSaveError(
        error instanceof ApiError && error.problems.length
          ? error.problems.join(" ")
          : errorMessage(error),
      );
    } finally {
      setSaving(false);
    }
  }

  function discard() {
    if (saved) setDraft(structuredClone(saved.data));
    setSaveError("");
  }

  return {
    saved,
    draft,
    setDraft,
    dirty,
    problems,
    saving,
    saveError,
    justSaved,
    loadError,
    reload: fetchSaved,
    save,
    discard,
  };
}
