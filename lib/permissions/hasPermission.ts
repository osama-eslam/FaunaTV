import { getRole, type Permission } from "./definitions";

export type AdminUserPermissions = {
  role_id: string;
  custom_permissions: Permission[] | null;
};

/** Effective permission list: custom overrides win entirely over role defaults, mirroring admin_has_permission() in SQL. */
export function resolvePermissions(admin: AdminUserPermissions): Permission[] {
  if (admin.custom_permissions) return admin.custom_permissions;
  return getRole(admin.role_id)?.defaults ?? [];
}

export function hasPermission(admin: AdminUserPermissions, permission: Permission): boolean {
  return resolvePermissions(admin).includes(permission);
}
