"use client";

import { useState, useEffect, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { X } from "lucide-react";
import { userService } from "@/services/users";
import { roleService } from "@/services/roles";
import { CreateAdminUserRequest, Role } from "@/interfaces";

interface AddUserModalProps {
  isOpen: boolean;
  onClose: () => void;
  onUserAdded: () => void;
}

export default function AddUserModal({ isOpen, onClose, onUserAdded }: AddUserModalProps) {
  const [formData, setFormData] = useState({
    name: "",
    family: "",
    email: "",
    mobile: "",
    password: "",
    role_id: ""
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [roles, setRoles] = useState<Role[]>([]);
  const [rolesLoading, setRolesLoading] = useState(false);

  const loadRoles = useCallback(async () => {
    try {
      setRolesLoading(true);
      const rolesData = await roleService.getRoles();
      setRoles(rolesData);
      // Set default role if available
      if (rolesData.length > 0 && !formData.role_id) {
        setFormData(prev => ({ ...prev, role_id: rolesData[0].id.toString() }));
      }
    } catch (error) {
      console.error('Error loading roles:', error);
    } finally {
      setRolesLoading(false);
    }
  }, [formData.role_id]);

  useEffect(() => {
    if (isOpen) {
      loadRoles();
    }
  }, [isOpen, loadRoles]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    try {
      const userData: CreateAdminUserRequest = {
        name: formData.name,
        family: formData.family,
        email: formData.email,
        mobile: formData.mobile,
        password: formData.password,
        role_id: parseInt(formData.role_id, 10)
      };

      await userService.createAdminUser(userData);
      setFormData({ name: "", family: "", email: "", mobile: "", password: "", role_id: "" });
      onUserAdded();
      onClose();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "خطا در ایجاد کاربر");
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-800">افزودن کاربر جدید</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 transition-colors"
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
            <Label className="text-right">نام</Label>
            <Input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="نام کاربر"
              required
            />
          </div>

          <div>
            <Label className="text-right">نام خانوادگی</Label>
            <Input
              type="text"
              value={formData.family}
              onChange={(e) => setFormData({ ...formData, family: e.target.value })}
              placeholder="نام خانوادگی کاربر"
              required
            />
          </div>

          <div>
            <Label className="text-right">ایمیل</Label>
            <Input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              placeholder="example@email.com"
            />
          </div>

          <div>
            <Label className="text-right">شماره موبایل</Label>
            <Input
              type="tel"
              value={formData.mobile}
              onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
              placeholder="09123456789"
              required
            />
          </div>

          <div>
            <Label className="text-right">رمز عبور</Label>
            <Input
              type="password"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              placeholder="رمز عبور کاربر"
              required
            />
          </div>

          <div>
            <Label className="text-right">نقش</Label>
            <Select 
              value={formData.role_id} 
              onValueChange={(value) => setFormData({ ...formData, role_id: value })}
              disabled={rolesLoading}
            >
              <SelectTrigger>
                <SelectValue placeholder={rolesLoading ? "در حال بارگذاری..." : "انتخاب نقش"} />
              </SelectTrigger>
              <SelectContent>
                {roles.map((role) => (
                  <SelectItem key={role.id} value={role.id.toString()}>
                    {role.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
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
