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
import { toast } from "sonner";

export default function PermissionsPage() {
  const [permissions, setPermissions] = useState<Permission[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editingPermission, setEditingPermission] = useState<Permission | null>(null);
  
  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(10);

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

  // Pagination calculations
  const totalPages = Math.ceil(permissions.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentPermissions = permissions.slice(startIndex, endIndex);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    // Reset to first page when permissions change
    setCurrentPage(1);
  }, [permissions.length]);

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
          className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white flex items-center justify-center gap-2 w-full sm:w-auto"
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
                currentPermissions.map((permission) => (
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

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="mt-4 sm:mt-6 bg-white rounded-xl shadow-md p-3 sm:p-4">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4">
            <div className="text-xs sm:text-sm text-gray-600">
              نمایش {startIndex + 1} تا {Math.min(endIndex, permissions.length)} از {permissions.length} دسترسی
            </div>
            <div className="flex items-center gap-2">
              <Button
                size="sm"
                variant="outline"
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className="text-xs sm:text-sm"
              >
                قبلی
              </Button>
              <div className="flex items-center gap-1">
                {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                  let pageNum;
                  if (totalPages <= 5) {
                    pageNum = i + 1;
                  } else if (currentPage <= 3) {
                    pageNum = i + 1;
                  } else if (currentPage >= totalPages - 2) {
                    pageNum = totalPages - 4 + i;
                  } else {
                    pageNum = currentPage - 2 + i;
                  }
                  return (
                    <Button
                      key={pageNum}
                      size="sm"
                      variant={currentPage === pageNum ? 'default' : 'outline'}
                      onClick={() => handlePageChange(pageNum)}
                      className={`min-w-[32px] sm:min-w-[40px] text-xs sm:text-sm ${
                        currentPage === pageNum 
                          ? 'bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white' 
                          : ''
                      }`}
                    >
                      {pageNum}
                    </Button>
                  );
                })}
              </div>
              <Button
                size="sm"
                variant="outline"
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="text-xs sm:text-sm"
              >
                بعدی
              </Button>
            </div>
          </div>
        </div>
      )}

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
      toast.success("دسترسی با موفقیت ایجاد شد");
      onPermissionAdded();
      onClose();
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : "خطا در ایجاد دسترسی";
      setError(errorMessage);
      toast.error(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-md flex items-center justify-center p-2 sm:p-4 z-50">
      <div className="bg-white rounded-xl sm:rounded-2xl shadow-2xl p-4 sm:p-6 lg:p-8 w-full max-w-md max-h-[95vh] sm:max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-4 sm:mb-6">
          <h2 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-800">افزودن دسترسی جدید</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 transition-colors p-1"
            disabled={isLoading}
          >
            <X className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3 sm:space-y-4">
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-3 sm:px-4 py-2 sm:py-3 rounded-lg text-right text-sm sm:text-base">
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
              className="w-full px-3 py-2 text-sm sm:text-base border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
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
              className="text-sm sm:text-base"
            />
          </div>

          <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 mt-4 sm:mt-6">
            <Button
              type="submit"
              disabled={isLoading}
              className="flex-1 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white py-2.5 sm:py-3 rounded-lg font-semibold text-sm sm:text-base"
            >
              {isLoading ? "در حال ایجاد..." : "افزودن"}
            </Button>
            <Button
              type="button"
              onClick={onClose}
              disabled={isLoading}
              className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-700 py-2.5 sm:py-3 rounded-lg font-semibold text-sm sm:text-base"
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
      toast.success("دسترسی با موفقیت ویرایش شد");
      onPermissionUpdated();
      onClose();
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : "خطا در ویرایش دسترسی";
      setError(errorMessage);
      toast.error(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen || !permission) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-md flex items-center justify-center p-2 sm:p-4 z-50">
      <div className="bg-white rounded-xl sm:rounded-2xl shadow-2xl p-4 sm:p-6 lg:p-8 w-full max-w-md max-h-[95vh] sm:max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-4 sm:mb-6">
          <h2 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-800">ویرایش دسترسی</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 transition-colors p-1"
            disabled={isLoading}
          >
            <X className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3 sm:space-y-4">
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-3 sm:px-4 py-2 sm:py-3 rounded-lg text-right text-sm sm:text-base">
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
              className="w-full px-3 py-2 text-sm sm:text-base border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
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
              className="text-sm sm:text-base"
            />
          </div>

          <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 mt-4 sm:mt-6">
            <Button
              type="submit"
              disabled={isLoading}
              className="flex-1 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white py-2.5 sm:py-3 rounded-lg font-semibold text-sm sm:text-base"
            >
              {isLoading ? "در حال ویرایش..." : "ویرایش"}
            </Button>
            <Button
              type="button"
              onClick={onClose}
              disabled={isLoading}
              className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-700 py-2.5 sm:py-3 rounded-lg font-semibold text-sm sm:text-base"
            >
              انصراف
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}

