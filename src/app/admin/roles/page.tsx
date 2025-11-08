"use client";

import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Plus, Edit, Trash2, X } from "lucide-react";
import { roleService } from "@/services/roles";
import { permissionService } from "@/services/permissions";
import { Role, CreateRoleRequest, UpdateRoleRequest, Permission } from "@/interfaces";
import { ResponsiveTable } from "@/components/ui/responsive-table";
import DeleteConfirmationModal from "@/components/DeleteConfirmationModal";

export default function RolesPage() {
  const [roles, setRoles] = useState<Role[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editingRole, setEditingRole] = useState<Role | null>(null);
  const [deleteModal, setDeleteModal] = useState<{
    isOpen: boolean;
    role: Role | null;
    isLoading: boolean;
    usersCount: number;
    checkingUsers: boolean;
    users: Array<{
      id: number;
      name: string;
      email: string;
      role: string;
    }>;
  }>({
    isOpen: false,
    role: null,
    isLoading: false,
    usersCount: 0,
    checkingUsers: false,
    users: []
  });

  useEffect(() => {
    loadRoles();
  }, []);

  const loadRoles = async () => {
    try {
      setLoading(true);
      const rolesData = await roleService.getRoles();
      setRoles(rolesData);
    } catch (error) {
      console.error('Error loading roles:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteRole = async (role: Role) => {
    // Check if role has users before deletion
    setDeleteModal({
      isOpen: true,
      role,
      isLoading: false,
      usersCount: 0,
      checkingUsers: true,
      users: []
    });

    try {
      // Fetch all users (with a reasonable limit)
      const usersData = await roleService.getRoleUsers(role.id, 1, 100);
      setDeleteModal(prev => ({
        ...prev,
        usersCount: usersData.meta.totalItems,
        users: usersData.data,
        checkingUsers: false
      }));
    } catch (error) {
      console.error('Error checking role users:', error);
      setDeleteModal(prev => ({
        ...prev,
        checkingUsers: false
      }));
    }
  };

  const confirmDeleteRole = async () => {
    if (!deleteModal.role) return;

    setDeleteModal(prev => ({ ...prev, isLoading: true }));

    try {
      await roleService.deleteRole(deleteModal.role.id);
      await loadRoles();
      setDeleteModal({
        isOpen: false,
        role: null,
        isLoading: false,
        usersCount: 0,
        checkingUsers: false,
        users: []
      });
    } catch (error) {
      console.error('Error deleting role:', error);
      setDeleteModal(prev => ({ ...prev, isLoading: false }));
    }
  };

  const cancelDeleteRole = () => {
    setDeleteModal({
      isOpen: false,
      role: null,
      isLoading: false,
      usersCount: 0,
      checkingUsers: false,
      users: []
    });
  };

  const handleEditRole = (role: Role) => {
    setEditingRole(role);
    setShowEditModal(true);
  };

  if (loading) {
    return (
      <div className="bg-white rounded-xl shadow-md p-8">
        <div className="text-center text-gray-500">در حال بارگذاری...</div>
      </div>
    );
  }

  return (
    <div className="px-2 sm:px-0">
      <div className="mb-4 sm:mb-6 lg:mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-800 mb-1 sm:mb-2">مدیریت نقش‌ها</h1>
          <p className="text-sm sm:text-base text-gray-600">ایجاد و مدیریت نقش‌های کاربری</p>
        </div>
        <Button
          onClick={() => setShowAddModal(true)}
          className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white flex items-center justify-center gap-2 w-full sm:w-auto"
          size="sm"
        >
          <Plus className="w-4 h-4 sm:w-5 sm:h-5" />
          <span className="text-sm sm:text-base">افزودن نقش</span>
        </Button>
      </div>

      <div className="bg-white rounded-xl shadow-md overflow-hidden">
        <ResponsiveTable>
          <table className="w-full min-w-[600px]">
            <thead className="bg-gray-50 sticky top-0 z-10">
              <tr>
                <th className="px-3 sm:px-4 lg:px-6 py-2 sm:py-3 text-right text-xs font-semibold text-gray-700 whitespace-nowrap">
                  نام نقش
                </th>
                <th className="px-3 sm:px-4 lg:px-6 py-2 sm:py-3 text-right text-xs font-semibold text-gray-700 whitespace-nowrap">
                  توضیحات
                </th>
                <th className="px-3 sm:px-4 lg:px-6 py-2 sm:py-3 text-right text-xs font-semibold text-gray-700 whitespace-nowrap">
                  تاریخ ایجاد
                </th>
                <th className="px-3 sm:px-4 lg:px-6 py-2 sm:py-3 text-right text-xs font-semibold text-gray-700 whitespace-nowrap">
                  عملیات
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {roles.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-3 sm:px-4 py-8 sm:py-12 text-center text-gray-500 text-sm">
                    هیچ نقشی یافت نشد
                  </td>
                </tr>
              ) : (
                roles.map((role) => (
                  <tr key={role.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-3 sm:px-4 lg:px-6 py-2 sm:py-3 text-xs text-gray-800">
                      <span className="block max-w-[120px] sm:max-w-[150px] truncate" title={role.name}>{role.name}</span>
                    </td>
                    <td className="px-3 sm:px-4 lg:px-6 py-2 sm:py-3 text-xs text-gray-600">
                      <span className="block max-w-[200px] sm:max-w-[300px] truncate" title={role.description}>{role.description}</span>
                    </td>
                    <td className="px-3 sm:px-4 lg:px-6 py-2 sm:py-3 text-xs text-gray-800 whitespace-nowrap">
                      {new Date(role.created_at).toLocaleDateString('fa-IR')}
                    </td>
                    <td className="px-3 sm:px-4 lg:px-6 py-2 sm:py-3 text-xs whitespace-nowrap">
                      <div className="flex gap-1 sm:gap-2">
                        <Button 
                          size="sm" 
                          variant="outline"
                          onClick={() => handleEditRole(role)}
                          className="p-1 sm:p-2 h-auto"
                        >
                          <Edit className="w-3 h-3 sm:w-4 sm:h-4" />
                        </Button>
                        <Button 
                          size="sm" 
                          variant="destructive"
                          onClick={() => handleDeleteRole(role)}
                          className="p-1 sm:p-2 h-auto"
                        >
                          <Trash2 className="w-3 h-3 sm:w-4 sm:h-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </ResponsiveTable>
      </div>

      <AddRoleModal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        onRoleAdded={loadRoles}
      />

      <EditRoleModal
        isOpen={showEditModal}
        onClose={() => {
          setShowEditModal(false);
          setEditingRole(null);
        }}
        onRoleUpdated={loadRoles}
        role={editingRole}
      />

      <DeleteConfirmationModal
        isOpen={deleteModal.isOpen}
        onClose={cancelDeleteRole}
        onConfirm={confirmDeleteRole}
        title="حذف نقش"
        message={
          deleteModal.checkingUsers
            ? "در حال بررسی کاربران مرتبط..."
            : deleteModal.usersCount > 0
            ? `هشدار: این نقش به ${deleteModal.usersCount} کاربر اختصاص یافته است. آیا از حذف این نقش اطمینان دارید؟ این عمل قابل بازگشت نیست.`
            : "آیا از حذف این نقش اطمینان دارید؟ این عمل قابل بازگشت نیست."
        }
        itemName={deleteModal.role?.name}
        isLoading={deleteModal.isLoading}
        members={deleteModal.users.map(user => ({
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role
        }))}
      />
    </div>
  );
}

// Add Role Modal Component
function AddRoleModal({ isOpen, onClose, onRoleAdded }: {
  isOpen: boolean;
  onClose: () => void;
  onRoleAdded: () => void;
}) {
  const [formData, setFormData] = useState({
    name: "",
    description: ""
  });
  const [permissions, setPermissions] = useState<Permission[]>([]);
  const [selectedPermissionIds, setSelectedPermissionIds] = useState<number[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [loadingPermissions, setLoadingPermissions] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (isOpen) {
      loadPermissions();
      setFormData({ name: "", description: "" });
      setSelectedPermissionIds([]);
      setError("");
    }
  }, [isOpen]);

  const loadPermissions = async () => {
    try {
      setLoadingPermissions(true);
      const permissionsData = await permissionService.getPermissions();
      setPermissions(permissionsData);
    } catch (err) {
      console.error('Error loading permissions:', err);
    } finally {
      setLoadingPermissions(false);
    }
  };

  const handlePermissionToggle = (permissionId: number) => {
    setSelectedPermissionIds(prev => 
      prev.includes(permissionId)
        ? prev.filter(id => id !== permissionId)
        : [...prev, permissionId]
    );
  };

  const handleSelectAll = () => {
    if (selectedPermissionIds.length === permissions.length) {
      setSelectedPermissionIds([]);
    } else {
      setSelectedPermissionIds(permissions.map(p => p.id));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    try {
      const roleData: CreateRoleRequest = {
        name: formData.name,
        description: formData.description,
        permissionIds: selectedPermissionIds.length > 0 ? selectedPermissionIds : undefined
      };

      await roleService.createRole(roleData);
      setFormData({ name: "", description: "" });
      setSelectedPermissionIds([]);
      onRoleAdded();
      onClose();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "خطا در ایجاد نقش");
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-md flex items-center justify-center p-4 z-50 overflow-y-auto">
      <div className="bg-white rounded-2xl shadow-2xl p-6 sm:p-8 w-full max-w-3xl my-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl sm:text-2xl font-bold text-gray-800">افزودن نقش جدید</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 transition-colors"
            disabled={isLoading}
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-right">
              {error}
            </div>
          )}

          <div className="grid grid-cols-1 gap-4">
            <div>
              <Label className="text-right">نام نقش</Label>
              <Input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="نام نقش"
                required
              />
            </div>

            <div>
              <Label className="text-right">توضیحات</Label>
              <Textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="توضیحات نقش"
                rows={3}
              />
            </div>
          </div>

          <div className="border-t pt-4">
            <div className="flex items-center justify-between mb-4">
              <Label className="text-right text-base font-semibold">مجوزها</Label>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={handleSelectAll}
                disabled={loadingPermissions || permissions.length === 0}
              >
                {selectedPermissionIds.length === permissions.length && permissions.length > 0
                  ? "لغو انتخاب همه"
                  : "انتخاب همه"}
              </Button>
            </div>

            {loadingPermissions ? (
              <div className="text-center text-gray-500 py-8">در حال بارگذاری مجوزها...</div>
            ) : permissions.length === 0 ? (
              <div className="text-center text-gray-500 py-8">هیچ مجوزی یافت نشد</div>
            ) : (
              <div className="max-h-96 overflow-y-auto border rounded-lg p-4 space-y-3">
                {permissions.map((permission) => (
                  <label
                    key={permission.id}
                    className="flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors"
                  >
                    <Checkbox
                      checked={selectedPermissionIds.includes(permission.id)}
                      onChange={() => handlePermissionToggle(permission.id)}
                      className="mt-1"
                    />
                    <div className="flex-1">
                      <div className="font-medium text-gray-800">{permission.name}</div>
                      {permission.description && (
                        <div className="text-sm text-gray-600 mt-1">{permission.description}</div>
                      )}
                      {permission.code && (
                        <div className="text-xs text-gray-500 mt-1">کد: {permission.code}</div>
                      )}
                    </div>
                  </label>
                ))}
              </div>
            )}
          </div>

          <div className="flex gap-3 pt-4 border-t">
            <Button
              type="submit"
              disabled={isLoading}
              className="flex-1 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white py-3 rounded-lg font-semibold"
            >
              {isLoading ? "در حال ایجاد..." : "افزودن"}
            </Button>
            <Button
              type="button"
              onClick={onClose}
              disabled={isLoading}
              className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-700 py-3 rounded-lg font-semibold"
            >
              انصراف
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}

// Edit Role Modal Component
function EditRoleModal({ isOpen, onClose, onRoleUpdated, role }: {
  isOpen: boolean;
  onClose: () => void;
  onRoleUpdated: () => void;
  role: Role | null;
}) {
  const [formData, setFormData] = useState({
    name: "",
    description: ""
  });
  const [permissions, setPermissions] = useState<Permission[]>([]);
  const [selectedPermissionIds, setSelectedPermissionIds] = useState<number[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [loadingPermissions, setLoadingPermissions] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (isOpen && role) {
      loadPermissions();
      setFormData({
        name: role.name,
        description: role.description
      });
      // Extract permission IDs from role permissions
      const rolePermissionIds = role.permissions?.map(rp => rp.permission.id) || [];
      setSelectedPermissionIds(rolePermissionIds);
      setError("");
    }
  }, [isOpen, role]);

  const loadPermissions = async () => {
    try {
      setLoadingPermissions(true);
      const permissionsData = await permissionService.getPermissions();
      setPermissions(permissionsData);
    } catch (err) {
      console.error('Error loading permissions:', err);
    } finally {
      setLoadingPermissions(false);
    }
  };

  const handlePermissionToggle = (permissionId: number) => {
    setSelectedPermissionIds(prev => 
      prev.includes(permissionId)
        ? prev.filter(id => id !== permissionId)
        : [...prev, permissionId]
    );
  };

  const handleSelectAll = () => {
    if (selectedPermissionIds.length === permissions.length) {
      setSelectedPermissionIds([]);
    } else {
      setSelectedPermissionIds(permissions.map(p => p.id));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!role) return;

    setIsLoading(true);
    setError("");

    try {
      const roleData: UpdateRoleRequest = {
        name: formData.name,
        description: formData.description,
        permissionIds: selectedPermissionIds.length > 0 ? selectedPermissionIds : undefined
      };

      await roleService.updateRole(role.id, roleData);
      onRoleUpdated();
      onClose();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "خطا در ویرایش نقش");
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen || !role) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-md flex items-center justify-center p-4 z-50 overflow-y-auto">
      <div className="bg-white rounded-2xl shadow-2xl p-6 sm:p-8 w-full max-w-3xl my-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl sm:text-2xl font-bold text-gray-800">ویرایش نقش</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 transition-colors"
            disabled={isLoading}
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-right">
              {error}
            </div>
          )}

          <div className="grid grid-cols-1 gap-4">
            <div>
              <Label className="text-right">نام نقش</Label>
              <Input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="نام نقش"
                required
              />
            </div>

            <div>
              <Label className="text-right">توضیحات</Label>
              <Textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="توضیحات نقش"
                rows={3}
              />
            </div>
          </div>

          <div className="border-t pt-4">
            <div className="flex items-center justify-between mb-4">
              <Label className="text-right text-base font-semibold">مجوزها</Label>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={handleSelectAll}
                disabled={loadingPermissions || permissions.length === 0}
              >
                {selectedPermissionIds.length === permissions.length && permissions.length > 0
                  ? "لغو انتخاب همه"
                  : "انتخاب همه"}
              </Button>
            </div>

            {loadingPermissions ? (
              <div className="text-center text-gray-500 py-8">در حال بارگذاری مجوزها...</div>
            ) : permissions.length === 0 ? (
              <div className="text-center text-gray-500 py-8">هیچ مجوزی یافت نشد</div>
            ) : (
              <div className="max-h-96 overflow-y-auto border rounded-lg p-4 space-y-3">
                {permissions.map((permission) => (
                  <label
                    key={permission.id}
                    className="flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors"
                  >
                    <Checkbox
                      checked={selectedPermissionIds.includes(permission.id)}
                      onChange={() => handlePermissionToggle(permission.id)}
                      className="mt-1"
                    />
                    <div className="flex-1">
                      <div className="font-medium text-gray-800">{permission.name}</div>
                      {permission.description && (
                        <div className="text-sm text-gray-600 mt-1">{permission.description}</div>
                      )}
                      {permission.code && (
                        <div className="text-xs text-gray-500 mt-1">کد: {permission.code}</div>
                      )}
                    </div>
                  </label>
                ))}
              </div>
            )}
          </div>

          <div className="flex gap-3 pt-4 border-t">
            <Button
              type="submit"
              disabled={isLoading}
              className="flex-1 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white py-3 rounded-lg font-semibold"
            >
              {isLoading ? "در حال ویرایش..." : "ویرایش"}
            </Button>
            <Button
              type="button"
              onClick={onClose}
              disabled={isLoading}
              className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-700 py-3 rounded-lg font-semibold"
            >
              انصراف
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}