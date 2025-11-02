"use client";

import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Plus, Edit, X } from "lucide-react";
import { permissionService } from "@/services/permissions";
import { Permission, CreatePermissionRequest } from "@/interfaces";
import { ResponsiveTable } from "@/components/ui/responsive-table";

export default function PermissionsPage() {
  const [permissions, setPermissions] = useState<Permission[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editingPermission, setEditingPermission] = useState<Permission | null>(null);

  useEffect(() => {
    loadPermissions();
  }, []);

  const loadPermissions = async () => {
    try {
      setLoading(true);
      const permissionsData = await permissionService.getPermissions();
      setPermissions(permissionsData);
    } catch (error) {
      console.error('Error loading permissions:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleEditPermission = (permission: Permission) => {
    setEditingPermission(permission);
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
          <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-800 mb-1 sm:mb-2">مدیریت دسترسی‌ها</h1>
          <p className="text-sm sm:text-base text-gray-600">ایجاد و مدیریت دسترسی‌های کاربری</p>
        </div>
        <Button
          onClick={() => setShowAddModal(true)}
          className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white flex items-center justify-center gap-2 w-full sm:w-auto"
          size="sm"
        >
          <Plus className="w-4 h-4 sm:w-5 sm:h-5" />
          <span className="text-sm sm:text-base">افزودن دسترسی</span>
        </Button>
      </div>

      <div className="bg-white rounded-xl shadow-md overflow-hidden">
        <ResponsiveTable>
          <table className="w-full min-w-[800px]">
            <thead className="bg-gray-50 sticky top-0 z-10">
              <tr>
                <th className="px-3 sm:px-4 lg:px-6 py-2 sm:py-3 text-right text-xs font-semibold text-gray-700 whitespace-nowrap">
                  نام دسترسی
                </th>
                <th className="px-3 sm:px-4 lg:px-6 py-2 sm:py-3 text-right text-xs font-semibold text-gray-700 whitespace-nowrap">
                  کد دسترسی
                </th>
                <th className="px-3 sm:px-4 lg:px-6 py-2 sm:py-3 text-right text-xs font-semibold text-gray-700 whitespace-nowrap">
                  منبع
                </th>
                <th className="px-3 sm:px-4 lg:px-6 py-2 sm:py-3 text-right text-xs font-semibold text-gray-700 whitespace-nowrap">
                  عملیات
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
              {permissions.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-3 sm:px-4 py-8 sm:py-12 text-center text-gray-500 text-sm">
                    هیچ دسترسی‌ای یافت نشد
                  </td>
                </tr>
              ) : (
                permissions.map((permission) => (
                  <tr key={permission.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-3 sm:px-4 lg:px-6 py-2 sm:py-3 text-xs text-gray-800">
                      <span className="block max-w-[120px] sm:max-w-[150px] truncate" title={permission.name}>{permission.name}</span>
                    </td>
                    <td className="px-3 sm:px-4 lg:px-6 py-2 sm:py-3 text-xs text-gray-600">
                      <span className="block max-w-[100px] sm:max-w-[120px] truncate font-mono" title={permission.code}>{permission.code}</span>
                    </td>
                    <td className="px-3 sm:px-4 lg:px-6 py-2 sm:py-3 text-xs text-gray-600">
                      <span className="block max-w-[100px] sm:max-w-[120px] truncate" title={permission.resource}>{permission.resource}</span>
                    </td>
                    <td className="px-3 sm:px-4 lg:px-6 py-2 sm:py-3 text-xs">
                      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                        permission.action === 'GET' ? 'bg-blue-100 text-blue-800' :
                        permission.action === 'POST' ? 'bg-green-100 text-green-800' :
                        permission.action === 'PATCH' ? 'bg-yellow-100 text-yellow-800' :
                        permission.action === 'PUT' ? 'bg-purple-100 text-purple-800' :
                        'bg-red-100 text-red-800'
                      }`}>
                        {permission.action}
                      </span>
                    </td>
                    <td className="px-3 sm:px-4 lg:px-6 py-2 sm:py-3 text-xs text-gray-600">
                      <span className="block max-w-[200px] sm:max-w-[300px] truncate" title={permission.description}>{permission.description}</span>
                    </td>
                    <td className="px-3 sm:px-4 lg:px-6 py-2 sm:py-3 text-xs text-gray-800 whitespace-nowrap">
                      {new Date(permission.created_at).toLocaleDateString('fa-IR')}
                    </td>
                    <td className="px-3 sm:px-4 lg:px-6 py-2 sm:py-3 text-xs whitespace-nowrap">
                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={() => handleEditPermission(permission)}
                        className="p-1 sm:p-2 h-auto"
                      >
                        <Edit className="w-3 h-3 sm:w-4 sm:h-4" />
                      </Button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </ResponsiveTable>
      </div>

      <AddPermissionModal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        onPermissionAdded={loadPermissions}
      />

      <EditPermissionModal
        isOpen={showEditModal}
        onClose={() => {
          setShowEditModal(false);
          setEditingPermission(null);
        }}
        onPermissionUpdated={loadPermissions}
        permission={editingPermission}
      />
    </div>
  );
}

// Add Permission Modal Component
function AddPermissionModal({ isOpen, onClose, onPermissionAdded }: {
  isOpen: boolean;
  onClose: () => void;
  onPermissionAdded: () => void;
}) {
  const [formData, setFormData] = useState({
    name: "",
    code: "",
    description: "",
    resource: "",
    action: "GET" as 'GET' | 'POST' | 'PATCH' | 'DELETE' | 'PUT'
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    try {
      const permissionData: CreatePermissionRequest = {
        name: formData.name,
        code: formData.code,
        description: formData.description,
        resource: formData.resource,
        action: formData.action
      };

      await permissionService.createPermission(permissionData);
      setFormData({ name: "", code: "", description: "", resource: "", action: "GET" });
      onPermissionAdded();
      onClose();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "خطا در ایجاد دسترسی");
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-md flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-800">افزودن دسترسی جدید</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 transition-colors"
            disabled={isLoading}
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-right">
              {error}
            </div>
          )}

          <div>
            <Label className="text-right">نام دسترسی</Label>
            <Input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="نام دسترسی"
              required
            />
          </div>

          <div>
            <Label className="text-right">کد دسترسی</Label>
            <Input
              type="text"
              value={formData.code}
              onChange={(e) => setFormData({ ...formData, code: e.target.value })}
              placeholder="کد دسترسی (مثلاً: um-1001)"
              required
            />
          </div>

          <div>
            <Label className="text-right">منبع</Label>
            <Input
              type="text"
              value={formData.resource}
              onChange={(e) => setFormData({ ...formData, resource: e.target.value })}
              placeholder="منبع (مثلاً: user_management)"
              required
            />
          </div>

          <div>
            <Label className="text-right">عملیات</Label>
            <select
              value={formData.action}
              onChange={(e) => setFormData({ ...formData, action: e.target.value as 'GET' | 'POST' | 'PATCH' | 'DELETE' | 'PUT' })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              required
            >
              <option value="GET">GET</option>
              <option value="POST">POST</option>
              <option value="PATCH">PATCH</option>
              <option value="PUT">PUT</option>
              <option value="DELETE">DELETE</option>
            </select>
          </div>

          <div>
            <Label className="text-right">توضیحات</Label>
            <Textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="توضیحات دسترسی"
              rows={3}
            />
          </div>

          <div className="flex gap-3 mt-6">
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

// Edit Permission Modal Component
function EditPermissionModal({ isOpen, onClose, onPermissionUpdated, permission }: {
  isOpen: boolean;
  onClose: () => void;
  onPermissionUpdated: () => void;
  permission: Permission | null;
}) {
  const [formData, setFormData] = useState({
    name: "",
    code: "",
    description: "",
    resource: "",
    action: "GET" as 'GET' | 'POST' | 'PATCH' | 'DELETE' | 'PUT'
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (permission) {
      setFormData({
        name: permission.name,
        code: permission.code,
        description: permission.description,
        resource: permission.resource,
        action: permission.action
      });
    }
  }, [permission]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!permission) return;

    setIsLoading(true);
    setError("");

    try {
      const permissionData: Partial<CreatePermissionRequest> = {
        name: formData.name,
        code: formData.code,
        description: formData.description,
        resource: formData.resource,
        action: formData.action
      };

      await permissionService.updatePermission(permission.id, permissionData);
      onPermissionUpdated();
      onClose();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "خطا در ویرایش دسترسی");
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen || !permission) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-md flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-800">ویرایش دسترسی</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 transition-colors"
            disabled={isLoading}
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-right">
              {error}
            </div>
          )}

          <div>
            <Label className="text-right">نام دسترسی</Label>
            <Input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="نام دسترسی"
              required
            />
          </div>

          <div>
            <Label className="text-right">کد دسترسی</Label>
            <Input
              type="text"
              value={formData.code}
              onChange={(e) => setFormData({ ...formData, code: e.target.value })}
              placeholder="کد دسترسی"
              required
            />
          </div>

          <div>
            <Label className="text-right">منبع</Label>
            <Input
              type="text"
              value={formData.resource}
              onChange={(e) => setFormData({ ...formData, resource: e.target.value })}
              placeholder="منبع"
              required
            />
          </div>

          <div>
            <Label className="text-right">عملیات</Label>
            <select
              value={formData.action}
              onChange={(e) => setFormData({ ...formData, action: e.target.value as 'GET' | 'POST' | 'PATCH' | 'DELETE' | 'PUT' })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              required
            >
              <option value="GET">GET</option>
              <option value="POST">POST</option>
              <option value="PATCH">PATCH</option>
              <option value="PUT">PUT</option>
              <option value="DELETE">DELETE</option>
            </select>
          </div>

          <div>
            <Label className="text-right">توضیحات</Label>
            <Textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="توضیحات دسترسی"
              rows={3}
            />
          </div>

          <div className="flex gap-3 mt-6">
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

