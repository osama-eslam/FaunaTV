"use client";

import { useMemo, useRef, useState } from "react";
import type { WorldInsert, WorldRow } from "@/lib/supabase";
import type { AdminCollection } from "@/lib/useAdminCollection";
import { useAiLocalize } from "@/lib/useAiLocalize";
import {
  getLocalizationStatus,
  sumLocalizationCounts,
} from "@/lib/localizationStatus";
import {
  AdminField,
  AdminFieldEn,
  AdminInput,
  AiGenerateButton,
  GhostButton,
  GoldButton,
  LocalizationBadge,
  LocalizationProgressBar,
} from "./fields";
import ImageUploadField from "./ImageUploadField";

/** Arabic/English field pair that defines a world's localization completeness. */
function worldLocalizationPairs(world: WorldRow) {
  return [[world.name, world.name_en]] as const;
}

/**
 * Searchable multi-select for attaching a legend to any number of Worlds at
 * once (many-to-many via `legend_worlds`). A World still stores only a name
 * + cover image; once created it's reused from here for every future
 * legend. Leaving this empty keeps existing category/sub_category behavior
 * fully intact — Worlds are a parallel, optional layer on top.
 */
export default function WorldMultiSelect({
  worlds,
  value,
  onChange,
}: {
  worlds: AdminCollection<WorldRow, WorldInsert>;
  value: string[];
  onChange: (worldIds: string[]) => void;
}) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [creating, setCreating] = useState(false);
  const [newName, setNewName] = useState("");
  const [newNameEn, setNewNameEn] = useState("");
  const [newCover, setNewCover] = useState("");
  const [savingNew, setSavingNew] = useState(false);
  const [editingCoverForId, setEditingCoverForId] = useState<string | null>(null);
  const [nameDraft, setNameDraft] = useState("");
  const [coverDraft, setCoverDraft] = useState("");
  const [nameEnDraft, setNameEnDraft] = useState("");
  const [savingCover, setSavingCover] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { generate: generateLocalization, loading: localizing } = useAiLocalize();

  const selectedWorlds = useMemo(
    () =>
      value
        .map((id) => worlds.rows.find((w) => w.id === id))
        .filter((w): w is WorldRow => Boolean(w)),
    [value, worlds.rows]
  );

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return worlds.rows;
    return worlds.rows.filter((w) => w.name.toLowerCase().includes(q));
  }, [worlds.rows, query]);

  const exactMatch = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return null;
    return worlds.rows.find((w) => w.name.toLowerCase() === q) ?? null;
  }, [worlds.rows, query]);

  const localizationProgress = useMemo(
    () => sumLocalizationCounts(worlds.rows.map(worldLocalizationPairs)),
    [worlds.rows]
  );
  const newWorldLocalizationStatus = useMemo(
    () => getLocalizationStatus([[newName, newNameEn]] as const),
    [newName, newNameEn]
  );
  const editWorldLocalizationStatus = useMemo(
    () => getLocalizationStatus([[nameDraft, nameEnDraft]] as const),
    [nameDraft, nameEnDraft]
  );

  const closeAll = () => {
    setOpen(false);
    setCreating(false);
    setEditingCoverForId(null);
    setQuery("");
  };

  const toggleWorld = (worldId: string) => {
    onChange(
      value.includes(worldId)
        ? value.filter((id) => id !== worldId)
        : [...value, worldId]
    );
  };

  const removeWorld = (worldId: string) => {
    onChange(value.filter((id) => id !== worldId));
  };

  const startCreate = () => {
    setNewName(query.trim());
    setNewNameEn("");
    setNewCover("");
    setCreating(true);
  };

  const generateNewNameByAi = async () => {
    const name = newName.trim();
    if (!name) return;
    const result = await generateLocalization({
      texts: [{ key: "name", value: name }],
    });
    if (!result) return;
    setNewNameEn(result.texts.name ?? newNameEn);
  };

  const submitCreate = async () => {
    const name = newName.trim();
    if (!name || savingNew || localizing) return;
    setSavingNew(true);
    const created = await worlds.create({
      name,
      name_en: newNameEn.trim() || null,
      cover_image_url: newCover.trim() || null,
    });
    setSavingNew(false);
    if (created) {
      onChange([...value, created.id]);
      setCreating(false);
      setQuery("");
    }
  };

  const startEditCover = (world: WorldRow) => {
    setNameDraft(world.name);
    setCoverDraft(world.cover_image_url ?? "");
    setNameEnDraft(world.name_en ?? "");
    setEditingCoverForId(world.id);
  };

  const generateEditNameByAi = async () => {
    const name = nameDraft.trim();
    if (!name) return;
    const result = await generateLocalization({
      texts: [{ key: "name", value: name }],
    });
    if (!result) return;
    setNameEnDraft(result.texts.name ?? nameEnDraft);
  };

  const saveCover = async () => {
    const name = nameDraft.trim();
    if (!editingCoverForId || !name || savingCover || localizing) return;
    setSavingCover(true);
    const ok = await worlds.update(editingCoverForId, {
      name,
      name_en: nameEnDraft.trim() || null,
      cover_image_url: coverDraft.trim() || null,
    });
    setSavingCover(false);
    if (ok) setEditingCoverForId(null);
  };

  const editingCoverWorld = editingCoverForId
    ? worlds.rows.find((w) => w.id === editingCoverForId)
    : null;

  return (
    <div
      ref={containerRef}
      tabIndex={-1}
      onBlur={(e) => {
        if (!containerRef.current?.contains(e.relatedTarget as Node)) closeAll();
      }}
      className="relative"
    >
      <AdminField label="العوالم (اختياري)">
        <div className="space-y-2">
          {selectedWorlds.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {selectedWorlds.map((world) => (
                <span
                  key={world.id}
                  className="flex items-center gap-1.5 rounded-full border border-accent-gold/30 bg-accent-gold/10 py-1 ps-3 pe-1.5 text-xs font-semibold text-accent-gold"
                >
                  {world.name}
                  <button
                    type="button"
                    aria-label={`إزالة ${world.name}`}
                    onClick={() => removeWorld(world.id)}
                    className="flex h-4 w-4 items-center justify-center rounded-full text-accent-gold/80 transition-colors duration-200 hover:bg-accent-gold/20 hover:text-accent-gold"
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
          )}
          <AdminInput
            value={query}
            onFocus={() => setOpen(true)}
            onChange={(e) => {
              setQuery(e.target.value);
              setOpen(true);
            }}
            placeholder="ابحث عن عالم أو أنشئ عالمًا جديدًا..."
          />
        </div>
      </AdminField>

      {open && !creating && !editingCoverForId && (
        <div className="absolute z-20 mt-1 w-full overflow-hidden rounded-xl border border-edge-strong bg-background/95 shadow-2xl backdrop-blur-xl">
          {worlds.rows.length > 0 && (
            <LocalizationProgressBar
              filled={localizationProgress.filled}
              total={localizationProgress.total}
              className="m-1.5"
            />
          )}
          <div className="max-h-56 overflow-y-auto p-1.5">
            {matches.map((world) => {
              const checked = value.includes(world.id);
              return (
                <div
                  key={world.id}
                  role="checkbox"
                  aria-checked={checked}
                  tabIndex={0}
                  onClick={() => toggleWorld(world.id)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      toggleWorld(world.id);
                    }
                  }}
                  className="flex cursor-pointer items-center gap-2 rounded-lg px-3 py-2 text-sm transition-colors duration-200 hover:bg-white/5"
                >
                  <span
                    aria-hidden="true"
                    className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                      checked
                        ? "border-accent-gold bg-accent-gold text-background"
                        : "border-white/25"
                    }`}
                  >
                    {checked && (
                      <svg viewBox="0 0 12 12" className="h-2.5 w-2.5" fill="currentColor">
                        <path d="M4.5 8.4 2.1 6l-.9.9L4.5 10.2 10.8 3.9l-.9-.9z" />
                      </svg>
                    )}
                  </span>
                  <span
                    className={`flex-1 truncate ${
                      checked ? "font-bold text-accent-gold" : "text-neutral-200"
                    }`}
                  >
                    {world.name}
                  </span>
                  <LocalizationBadge
                    status={getLocalizationStatus(worldLocalizationPairs(world))}
                  />
                  {/* Offered for every world, not only the selected ones.
                      Gating this on `checked` meant a world's English name
                      could only be reached by first attaching that world to
                      whichever legend happened to be open — editing content
                      to reach a form. Worlds created here and never attached
                      were unreachable outright, so their `name_en` stayed
                      null and `pickText` in useHomeFeed.ts fell back to the
                      Arabic name on /en forever, with no way in the app to
                      fix it. The row is a checkbox and the pencil stops the
                      click from reaching it, so selection is unaffected. */}
                  <button
                    type="button"
                    aria-label={`تعديل «${world.name}»`}
                    title={`تعديل «${world.name}»`}
                    onClick={(e) => {
                      e.stopPropagation();
                      startEditCover(world);
                    }}
                    className="shrink-0 rounded px-1.5 py-0.5 text-xs text-neutral-400 transition-colors duration-200 hover:text-accent-gold"
                  >
                    ✎
                  </button>
                </div>
              );
            })}
            {matches.length === 0 && !query.trim() && (
              <p className="px-3 py-2 text-xs text-neutral-500">لا توجد عوالم بعد.</p>
            )}
          </div>
          {query.trim() && !exactMatch && (
            <button
              type="button"
              onClick={startCreate}
              className="block w-full border-t border-edge px-3 py-2.5 text-start text-sm font-semibold text-accent-gold transition-colors duration-200 hover:bg-accent-gold/10"
            >
              + إنشاء عالم جديد باسم «{query.trim()}»
            </button>
          )}
        </div>
      )}

      {open && creating && (
        <div className="absolute z-20 mt-1 w-full space-y-3 rounded-xl border border-edge-strong bg-background/95 p-4 shadow-2xl backdrop-blur-xl">
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs font-bold text-neutral-300">عالم جديد</p>
            <LocalizationBadge status={newWorldLocalizationStatus} />
          </div>
          <AdminField label="اسم العالم">
            <AdminInput
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              placeholder="مثال: مملكة الأسود"
            />
          </AdminField>
          <div className="flex items-end gap-2">
            <div className="flex-1">
              <AdminFieldEn label="World name">
                <AdminInput
                  dir="ltr"
                  value={newNameEn}
                  onChange={(e) => setNewNameEn(e.target.value)}
                />
              </AdminFieldEn>
            </div>
            <AiGenerateButton
              loading={localizing}
              onClick={() => void generateNewNameByAi()}
              disabled={!newName.trim() || localizing}
              className="shrink-0 !px-3 !py-2.5 text-xs"
            />
          </div>
          <ImageUploadField
            label="صورة الغلاف (اختياري)"
            value={newCover}
            onChange={setNewCover}
          />
          <p className="text-xs text-neutral-500">
            إن لم تُرفع صورة، ستُستخدم صورة بطاقة أول أسطورة تُضاف لهذا العالم تلقائيًا.
          </p>
          <div className="flex items-center justify-end gap-2">
            <GhostButton onClick={() => setCreating(false)}>إلغاء</GhostButton>
            <GoldButton
              onClick={() => void submitCreate()}
              disabled={!newName.trim() || savingNew || localizing}
            >
              {savingNew ? "جارٍ الإنشاء..." : "إنشاء"}
            </GoldButton>
          </div>
        </div>
      )}

      {open && editingCoverForId && editingCoverWorld && (
        <div className="absolute z-20 mt-1 w-full space-y-3 rounded-xl border border-edge-strong bg-background/95 p-4 shadow-2xl backdrop-blur-xl">
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs font-bold text-neutral-300">تعديل عالم</p>
            <LocalizationBadge status={editWorldLocalizationStatus} />
          </div>
          <AdminField label="اسم العالم">
            <AdminInput
              value={nameDraft}
              onChange={(e) => setNameDraft(e.target.value)}
              placeholder="مثال: مملكة الأسود"
            />
          </AdminField>
          <div className="flex items-end gap-2">
            <div className="flex-1">
              <AdminFieldEn label="World name">
                <AdminInput
                  dir="ltr"
                  value={nameEnDraft}
                  onChange={(e) => setNameEnDraft(e.target.value)}
                />
              </AdminFieldEn>
            </div>
            <AiGenerateButton
              loading={localizing}
              onClick={() => void generateEditNameByAi()}
              disabled={!nameDraft.trim() || localizing}
              className="shrink-0 !px-3 !py-2.5 text-xs"
            />
          </div>
          <ImageUploadField
            label="صورة الغلاف"
            value={coverDraft}
            onChange={setCoverDraft}
          />
          <div className="flex items-center justify-end gap-2">
            <GhostButton onClick={() => setEditingCoverForId(null)}>إلغاء</GhostButton>
            <GoldButton
              onClick={() => void saveCover()}
              disabled={!nameDraft.trim() || savingCover || localizing}
            >
              {savingCover ? "جارٍ الحفظ..." : "حفظ التعديلات"}
            </GoldButton>
          </div>
        </div>
      )}
    </div>
  );
}
