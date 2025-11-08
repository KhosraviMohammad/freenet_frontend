"use client";

import { Button } from "@/components/ui/button";
import { X, AlertTriangle, User } from "lucide-react";

interface Member {
  id: string | number;
  name: string;
  email?: string;
  family?: string;
  mobile?: string;
  role?: string;
}

interface DeleteConfirmationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  message: string;
  itemName?: string;
  isLoading?: boolean;
  members?: Member[];
}

export default function DeleteConfirmationModal({
  isOpen,
  onClose,
  onConfirm,
  title,
  message,
  itemName,
  isLoading = false,
  members = []
}: DeleteConfirmationModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-md flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-800">{title}</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 transition-colors"
            disabled={isLoading}
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="flex items-start gap-4 mb-6">
          <div className="flex-shrink-0">
            <AlertTriangle className="w-8 h-8 text-red-500" />
          </div>
          <div className="flex-1">
            <p className="text-gray-700 mb-2">{message}</p>
            {itemName && (
              <p className="text-sm text-gray-600 font-medium mb-4">
              &quot;{itemName}&quot;
            </p>
            )}
          </div>
        </div>

        {members.length > 0 && (
          <div className="mb-6 border-t pt-4">
            <div className="flex items-center gap-2 mb-3">
              <User className="w-5 h-5 text-gray-600" />
              <h3 className="text-lg font-semibold text-gray-800">
                لیست اعضا ({members.length} نفر)
              </h3>
            </div>
            <div className="max-h-64 overflow-y-auto border rounded-lg">
              <div className="divide-y divide-gray-200">
                {members.map((member, index) => (
                  <div key={member.id || index} className="p-3 hover:bg-gray-50 transition-colors">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <p className="font-medium text-gray-800">
                          {member.name} {member.family || ''}
                        </p>
                        <div className="flex flex-wrap gap-3 mt-1 text-sm text-gray-600">
                          {member.email && (
                            <span>ایمیل: {member.email}</span>
                          )}
                          {member.mobile && (
                            <span>موبایل: {member.mobile}</span>
                          )}
                          {member.role && (
                            <span>نقش: {member.role}</span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        <div className="flex gap-3 pt-4 border-t">
          <Button
            onClick={onConfirm}
            disabled={isLoading}
            className="flex-1 bg-red-600 hover:bg-red-700 text-white py-3 rounded-lg font-semibold"
          >
            {isLoading ? "در حال حذف..." : "حذف"}
          </Button>
          <Button
            onClick={onClose}
            disabled={isLoading}
            className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-700 py-3 rounded-lg font-semibold"
          >
            انصراف
          </Button>
        </div>
      </div>
    </div>
  );
}
