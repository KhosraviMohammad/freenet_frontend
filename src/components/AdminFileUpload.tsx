"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Upload, X, Loader2, CheckCircle2, AlertCircle } from "lucide-react";
import { toast } from "sonner";
import { fileService } from "@/services/files";

interface UploadedFile {
  id: string;
  file: File;
  url: string;
  uploading: boolean;
  error?: string;
}

export default function AdminFileUpload() {
  const [uploadedFiles, setUploadedFiles] = useState<UploadedFile[]>([]);
  const [isDragging, setIsDragging] = useState(false);

  const handleFileUpload = async (file: File) => {
    if (!fileService.validateFileType(file)) {
      toast.error("نوع فایل نامعتبر است", {
        description: "فقط فایل‌های تصویر، ویدیو و PDF مجاز است",
      });
      return;
    }

    if (!fileService.validateFileSize(file, 100)) {
      toast.error("حجم فایل بیش از حد مجاز است", {
        description: "حداکثر حجم فایل 100 مگابایت است",
      });
      return;
    }

    const fileId = Math.random().toString(36).substring(2, 9);
    const newFile: UploadedFile = {
      id: fileId,
      file,
      url: "",
      uploading: true,
    };

    setUploadedFiles((prev) => [...prev, newFile]);

    try {
      const response = await fileService.uploadFile(file, {
        onProgress: (progress) => {
          console.log(`Upload progress: ${progress}%`);
        },
        onSuccess: (result) => {
          console.log("File uploaded successfully:", result);
        },
        onError: (error) => {
          console.error("Upload error:", error);
        },
      });

      setUploadedFiles((prev) =>
        prev.map((f) =>
          f.id === fileId ? { ...f, url: response.publicUrl, uploading: false } : f
        )
      );

      toast.success("فایل با موفقیت آپلود شد", {
        description: response.publicUrl,
      });
    } catch (error) {
      console.error("Upload error:", error);
      toast.error("خطا در آپلود فایل", {
        description: "لطفاً دوباره تلاش کنید",
      });
      setUploadedFiles((prev) =>
        prev.map((f) =>
          f.id === fileId ? { ...f, uploading: false, error: "آپلود ناموفق" } : f
        )
      );
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      for (let i = 0; i < files.length; i++) {
        handleFileUpload(files[i]);
      }
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const files = e.dataTransfer.files;
    if (files && files.length > 0) {
      for (let i = 0; i < files.length; i++) {
        handleFileUpload(files[i]);
      }
    }
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const removeFile = (id: string) => {
    setUploadedFiles((prev) => prev.filter((f) => f.id !== id));
  };

  const copyUrl = (url: string) => {
    navigator.clipboard.writeText(url);
    toast.success("لینک کپی شد");
  };

  const getFileIcon = (fileName: string) => {
    const ext = fileName.split('.').pop()?.toLowerCase();
    if (['jpg', 'jpeg', 'png', 'gif', 'webp', 'svg'].includes(ext || '')) {
      return '🖼️';
    }
    if (['mp4', 'avi', 'mov', 'wmv', 'flv', 'webm'].includes(ext || '')) {
      return '🎥';
    }
    if (['pdf'].includes(ext || '')) {
      return '📄';
    }
    return '📁';
  };

  const totalSize = uploadedFiles.reduce((sum, f) => sum + f.file.size, 0);

  return (
    <div className="space-y-6">
      {/* Upload Area */}
      <div
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        className={`border-2 border-dashed rounded-lg p-8 text-center transition-all ${
          isDragging
            ? "border-purple-500 bg-purple-50"
            : "border-gray-300 hover:border-purple-400 bg-gray-50"
        }`}
      >
        <Upload className="w-16 h-16 mx-auto mb-4 text-gray-400" />
        <h3 className="text-lg font-semibold text-gray-700 mb-2">آپلود فایل</h3>
        <p className="text-gray-600 mb-2">
          فایل را اینجا بکشید یا برای انتخاب فایل کلیک کنید
        </p>
        <p className="text-sm text-gray-500 mb-4">
          فرمت‌های مجاز: تصویر، ویدیو، PDF (حداکثر 100 MB)
        </p>
        <input
          type="file"
          id="admin-file-upload"
          className="hidden"
          onChange={handleFileChange}
          multiple
          accept="image/*,video/*,.pdf"
        />
        <Button
          variant="outline"
          onClick={() => document.getElementById("admin-file-upload")?.click()}
          className="bg-white hover:bg-gray-50"
        >
          <Upload className="w-4 h-4 mr-2" /> انتخاب فایل
        </Button>
      </div>

      {/* Uploaded Files List */}
      {uploadedFiles.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-gray-700">
              فایل‌های آپلود شده ({uploadedFiles.length})
            </h3>
            <span className="text-sm text-gray-500">
              حجم کل: {fileService.formatFileSize(totalSize)}
            </span>
          </div>

          <div className="space-y-2">
            {uploadedFiles.map((uploadedFile) => (
              <div
                key={uploadedFile.id}
                className={`flex items-center gap-4 p-4 bg-white rounded-lg border ${
                  uploadedFile.uploading || uploadedFile.error
                    ? "border-yellow-300 bg-yellow-50"
                    : "border-green-300 bg-green-50"
                }`}
              >
                <div className="text-3xl">{getFileIcon(uploadedFile.file.name)}</div>

                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-medium text-gray-800">
                      {uploadedFile.file.name}
                    </p>
                    {uploadedFile.uploading && (
                      <Loader2 className="w-4 h-4 text-purple-600 animate-spin" />
                    )}
                    {!uploadedFile.uploading && uploadedFile.url && (
                      <CheckCircle2 className="w-4 h-4 text-green-600" />
                    )}
                    {uploadedFile.error && (
                      <AlertCircle className="w-4 h-4 text-red-600" />
                    )}
                  </div>
                  <p className="text-xs text-gray-500 mt-1">
                    {fileService.formatFileSize(uploadedFile.file.size)}
                  </p>
                  {uploadedFile.url && (
                    <div className="flex items-center gap-2 mt-2">
                      <input
                        type="text"
                        value={uploadedFile.url}
                        readOnly
                        className="flex-1 px-2 py-1 text-xs bg-white border border-gray-300 rounded truncate"
                        onClick={(e) => (e.target as HTMLInputElement).select()}
                      />
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => copyUrl(uploadedFile.url)}
                        className="h-7"
                      >
                        کپی
                      </Button>
                    </div>
                  )}
                </div>

                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => removeFile(uploadedFile.id)}
                  className="text-red-500 hover:text-red-700 hover:bg-red-50"
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
