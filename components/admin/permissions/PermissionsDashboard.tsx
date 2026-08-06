"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";
import { useToast } from "@/components/ui/Toast";
import ConfirmDialog from "@/components/ui/ConfirmDialog";
import { useAdminUsersList, type AdminUserRow } from "@/lib/analysis/useAdminUsersList";
import { PERMISSIONS, PERMISSION_LABELS, ROLES, getRole, type Permission, type RoleId } from "@/lib/permissions/definitions";
import { resolvePermissions } from "@/lib/permissions/hasPermission";
import {
  AdminField,
  AdminInput,
  AdminSelect,
  DangerButton,
  EmptyState,
  GhostButton,
  GlassPanel,
  GoldButton,
  LoadErrorState,
  LoadingRows,
  ToggleSwitch,
} from "@/components/admin/fields";

type Draft = {
  fullName: string;
  email: string;
  roleId: RoleId;
  customize: boolean;
  permissions: Permission[];
  status: "active" | "suspended";
};

function draftFromRole(roleId: RoleId): Draft {
  return {
    fullName: "",
    email: "",
    roleId,
    customize: false,
    permissions: getRole(roleId)?.defaults ?? [],
    status: "active",
  };
}

function draftFromRow(row: AdminUserRow): Draft {
  return {
    fullName: row.full_name,
    email: row.email,
    roleId: (row.role_id as RoleId) ?? "viewer",
    customize: row.custom_permissions !== null,
    permissions: resolvePermissions(row),
    status: row.status,
  };
}

/**
 * Creating an admin here DOES grant /super-admin access: proxy.ts and
 * app/super-admin/page.tsx both authorise from these rows via
 * is_active_admin(), so adding someone here lets them in and removing or
 * suspending them takes it away.
 *
 * A row is inserted from an email alone and starts with no user_id — shown as
 * "بانتظار التسجيل". It gets linked either by handle_new_user() when that
 * email registers, or by link_admin_account() the first time an already-
 * registered person opens /super-admin. Until it is linked the account is
 * refused, because is_active_admin() matches on user_id.
 */
export default function PermissionsDashboard() {
  const { state, reload } = useAdminUsersList();
  const { showToast } = useToast();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draft, setDraft] = useState<Draft>(draftFromRole("viewer"));
  const [saving, setSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<AdminUserRow | null>(null);

  const startCreate = () => {
    setEditingId(null);
    setDraft(draftFromRole("viewer"));
  };

  const startEdit = (row: AdminUserRow) => {
    setEditingId(row.id);
    setDraft(draftFromRow(row));
  };

  const setRole = (roleId: RoleId) => {
    setDraft((d) => ({
      ...d,
      roleId,
      permissions: d.customize ? d.permissions : (getRole(roleId)?.defaults ?? []),
    }));
  };

  const togglePermission = (permission: Permission) => {
    setDraft((d) => ({
      ...d,
      permissions: d.permissions.includes(permission)
        ? d.permissions.filter((p) => p !== permission)
        : [...d.permissions, permission],
    }));
  };

  const canSave = Boolean(draft.fullName.trim() && draft.email.trim());

  const save = async () => {
    if (!canSave || saving) return;
    setSaving(true);
    const values = {
      full_name: draft.fullName.trim(),
      email: draft.email.trim().toLowerCase(),
      role_id: draft.roleId,
      custom_permissions: draft.customize ? draft.permissions : null,
      status: draft.status,
    };

    const { error } = editingId
      ? await supabase.from("admin_users").update(values).eq("id", editingId)
      : await supabase.from("admin_users").insert(values);

    if (error) {
      setSaving(false);
      showToast("error", `تعذر الحفظ: ${error.message}`);
      return;
    }

    // A row is written with no user_id, and access is decided by user_id — so
    // until it is linked the new admin is refused however many permissions
    // they hold. Try to link it right now: this succeeds whenever the address
    // already has an account, which is the case the registration trigger can
    // never cover, since that trigger only fires on first sign-up.
    const { data: linked } = await supabase.rpc("link_admin_account_by_email", {
      target_email: values.email,
    });

    setSaving(false);
    showToast(
      "success",
      editingId
        ? "تم تحديث الحساب."
        : linked === true
          ? "تم إنشاء الحساب الإداري وربطه — يمكنه الدخول الآن بصلاحياته."
          : "تم إنشاء الحساب الإداري — لا يوجد تسجيل بهذا البريد بعد، وسيُربط تلقائيًا فور تسجيله."
    );
    reload();
    if (!editingId) startCreate();
  };

  const remove = async (row: AdminUserRow) => {
    const { error } = await supabase.from("admin_users").delete().eq("id", row.id);
    if (error) {
      showToast("error", `تعذر الحذف: ${error.message}`);
      return;
    }
    showToast("success", "تم حذف الحساب.");
    reload();
    if (editingId === row.id) startCreate();
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_1.3fr]">
      <GlassPanel>
        <div className="flex items-center justify-between">
          <h3 className="font-heading text-lg font-black text-foreground">حسابات الإدارة</h3>
          <GoldButton onClick={startCreate}>+ حساب جديد</GoldButton>
        </div>
        <div className="mt-5 space-y-3">
          {state.status === "loading" ? (
            <LoadingRows />
          ) : state.status === "error" ? (
            <LoadErrorState message={state.message} onRetry={reload} />
          ) : state.data.length === 0 ? (
            <EmptyState message="لا توجد حسابات إدارية بعد." />
          ) : (
            state.data.map((row) => (
              <div
                key={row.id}
                className={`flex items-center gap-3 rounded-2xl border p-3 transition-colors duration-300 ${
                  editingId === row.id
                    ? "border-accent-gold/50 bg-accent-gold/5"
                    : "border-white/10 bg-white/[0.03] hover:border-white/20"
                }`}
              >
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-bold text-foreground">{row.full_name}</p>
                  <p className="truncate text-xs text-neutral-500">
                    {row.email} · {getRole(row.role_id)?.nameAr ?? row.role_id}
                    {!row.user_id && " · بانتظار التسجيل"}
                  </p>
                </div>
                <span
                  className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold ${
                    row.status === "active" ? "bg-emerald-500/10 text-emerald-300" : "bg-red-500/10 text-red-300"
                  }`}
                >
                  {row.status === "active" ? "نشط" : "موقوف"}
                </span>
                <GhostButton onClick={() => startEdit(row)}>تعديل</GhostButton>
                <DangerButton onClick={() => setDeleteTarget(row)}>حذف</DangerButton>
              </div>
            ))
          )}
        </div>
      </GlassPanel>

      <GlassPanel>
        <h3 className="font-heading text-lg font-black text-foreground">
          {editingId ? "تعديل الحساب" : "إنشاء حساب إداري جديد"}
        </h3>

        <div className="mt-5 space-y-4">
          <div className="grid gap-2 sm:grid-cols-2">
            <AdminField label="الاسم الكامل">
              <AdminInput value={draft.fullName} onChange={(e) => setDraft((d) => ({ ...d, fullName: e.target.value }))} />
            </AdminField>
            <AdminField label="البريد الإلكتروني">
              <AdminInput
                dir="ltr"
                type="email"
                value={draft.email}
                onChange={(e) => setDraft((d) => ({ ...d, email: e.target.value }))}
              />
            </AdminField>
          </div>

          <AdminField label="الدور">
            <AdminSelect value={draft.roleId} onChange={(e) => setRole(e.target.value as RoleId)}>
              {ROLES.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.nameAr} ({r.nameEn})
                </option>
              ))}
            </AdminSelect>
          </AdminField>

          <ToggleSwitch
            label="نشط"
            checked={draft.status === "active"}
            onChange={(checked) => setDraft((d) => ({ ...d, status: checked ? "active" : "suspended" }))}
          />

          <ToggleSwitch
            label="تخصيص الصلاحيات يدويًا (بدلًا من افتراضيات الدور)"
            checked={draft.customize}
            onChange={(checked) =>
              setDraft((d) => ({
                ...d,
                customize: checked,
                permissions: checked ? d.permissions : (getRole(d.roleId)?.defaults ?? []),
              }))
            }
          />

          <div
            className={`grid gap-2 rounded-2xl border border-white/10 bg-black/20 p-4 sm:grid-cols-2 ${
              draft.customize ? "" : "opacity-50"
            }`}
          >
            {PERMISSIONS.map((permission) => (
              <label key={permission} className="flex items-center gap-2 text-xs text-neutral-300">
                <input
                  type="checkbox"
                  disabled={!draft.customize}
                  checked={draft.permissions.includes(permission)}
                  onChange={() => togglePermission(permission)}
                  className="h-4 w-4 rounded border-white/20 bg-black/50 accent-[--color-accent-gold]"
                />
                {PERMISSION_LABELS[permission].ar}
              </label>
            ))}
          </div>
        </div>

        <div className="mt-6 flex items-center justify-end gap-3">
          {editingId && <GhostButton onClick={startCreate}>إلغاء التعديل</GhostButton>}
          <GoldButton onClick={() => void save()} disabled={!canSave || saving}>
            {saving ? "جارٍ الحفظ..." : editingId ? "حفظ التعديلات" : "إنشاء الحساب"}
          </GoldButton>
        </div>
      </GlassPanel>

      <ConfirmDialog
        open={deleteTarget !== null}
        title="حذف الحساب الإداري"
        message={`سيتم حذف "${deleteTarget?.full_name ?? ""}" نهائيًا. هل أنت متأكد؟`}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={() => {
          if (deleteTarget) void remove(deleteTarget);
          setDeleteTarget(null);
        }}
      />
    </div>
  );
}
