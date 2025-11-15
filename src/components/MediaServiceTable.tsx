'use client';

import { useState, useEffect } from 'react';
import { fileService } from '@/services/files';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ResponsiveTable } from '@/components/ui/responsive-table';
import { toast } from 'sonner';

interface MediaRecord {
  id: string;
  fileName: string;
  originalName: string;
  type: 'image' | 'video' | 'document' | 'audio';
  size: number;
  uploadedBy: string;
  uploadedAt: string;
  url: string;
}

export default function MediaServiceTable() {
  const [mediaItems, setMediaItems] = useState<MediaRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingMedia, setEditingMedia] = useState<MediaRecord | null>(null);
  const [formData, setFormData] = useState({
    fileName: '',
    originalName: '',
    type: 'image' as 'image' | 'video' | 'document' | 'audio',
    uploadedBy: ''
  });

  useEffect(() => {
    loadMediaItems();
  }, []);

  const loadMediaItems = async () => {
    try {
      setLoading(true);
      const data = await fileService.getMyFiles();
      // Map MyFile to MediaRecord format
      const mappedData: MediaRecord[] = data.map((file) => {
        // Determine type from mimeType
        let type: 'image' | 'video' | 'document' | 'audio' = 'document';
        if (file.mimeType.startsWith('image/')) {
          type = 'image';
        } else if (file.mimeType.startsWith('video/')) {
          type = 'video';
        } else if (file.mimeType.includes('audio/') || file.mimeType.includes('sound/')) {
          type = 'audio';
        } else if (file.mimeType.includes('pdf') || file.mimeType.includes('document') || file.mimeType.includes('text/')) {
          type = 'document';
        }

        return {
          id: file.id,
          fileName: file.fileName,
          originalName: file.originalName,
          type,
          size: file.size,
          uploadedBy: file.userId,
          uploadedAt: file.createdAt,
          url: file.publicUrl,
        };
      });
      setMediaItems(mappedData);
    } catch (error) {
      console.error('Error loading media items:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // Note: Creating/updating media items through the API is not available
    // This form is kept for UI consistency but won't actually save
    toast.error('این قابلیت در حال حاضر در دسترس نیست. لطفاً از بخش آپلود فایل استفاده کنید.');
    setIsDialogOpen(false);
    resetForm();
  };

  const handleEdit = (media: MediaRecord) => {
    setEditingMedia(media);
    setFormData({
      fileName: media.fileName,
      originalName: media.originalName,
      type: media.type,
      uploadedBy: media.uploadedBy
    });
    setIsDialogOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (confirm('آیا مطمئن هستید که می‌خواهید این فایل را حذف کنید؟')) {
      try {
        const file = mediaItems.find(item => item.id === id);
        if (file) {
          await fileService.deleteFile(file.fileName);
          await loadMediaItems();
        }
      } catch (error) {
        console.error('Error deleting media item:', error);
      }
    }
  };

  const resetForm = () => {
    setFormData({
      fileName: '',
      originalName: '',
      type: 'image',
      uploadedBy: ''
    });
    setEditingMedia(null);
  };

  const openDialog = () => {
    resetForm();
    setIsDialogOpen(true);
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const totalSize = mediaItems.reduce((sum, item) => sum + item.size, 0);
  const imageCount = mediaItems.filter(item => item.type === 'image').length;
  const videoCount = mediaItems.filter(item => item.type === 'video').length;

  if (loading) {
    return (
      <div className="bg-white rounded-xl shadow-md p-8">
        <div className="text-center text-gray-500">در حال بارگذاری...</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2 sm:gap-4">
        <Card>
          <CardHeader className="pb-1 sm:pb-2">
            <CardTitle className="text-xs sm:text-sm font-medium text-gray-600">کل فایل‌ها</CardTitle>
          </CardHeader>
          <CardContent className="pt-1 sm:pt-2">
            <div className="text-lg sm:text-2xl font-bold text-blue-600">
              {mediaItems.length}
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">تصاویر</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">
              {imageCount}
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">ویدیوها</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-600">
              {videoCount}
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">حجم کل</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">
              {formatFileSize(totalSize)}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Add Media Button */}
      <div className="flex justify-end">
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={openDialog}>افزودن فایل جدید</Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>
                {editingMedia ? 'ویرایش فایل' : 'افزودن فایل جدید'}
              </DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label htmlFor="fileName">نام فایل</Label>
                <Input
                  id="fileName"
                  value={formData.fileName}
                  onChange={(e) => setFormData({ ...formData, fileName: e.target.value })}
                  required
                />
              </div>
              
              <div>
                <Label htmlFor="originalName">نام اصلی</Label>
                <Input
                  id="originalName"
                  value={formData.originalName}
                  onChange={(e) => setFormData({ ...formData, originalName: e.target.value })}
                  required
                />
              </div>
              
              <div>
                <Label htmlFor="type">نوع فایل</Label>
                <Select value={formData.type} onValueChange={(value: 'image' | 'video' | 'document' | 'audio') => setFormData({ ...formData, type: value })}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="image">تصویر</SelectItem>
                    <SelectItem value="video">ویدیو</SelectItem>
                    <SelectItem value="document">سند</SelectItem>
                    <SelectItem value="audio">صوت</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div>
                <Label htmlFor="uploadedBy">آپلود کننده</Label>
                <Input
                  id="uploadedBy"
                  value={formData.uploadedBy}
                  onChange={(e) => setFormData({ ...formData, uploadedBy: e.target.value })}
                  required
                />
              </div>
              
              <div className="flex justify-end space-x-2">
                <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>
                  لغو
                </Button>
                <Button type="submit">
                  {editingMedia ? 'ویرایش' : 'افزودن'}
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Media Items Table */}
      <Card>
        <CardHeader className="p-3 sm:p-6">
          <CardTitle className="text-base sm:text-lg">فایل‌های رسانه</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <ResponsiveTable>
            <table className="w-full min-w-[600px]">
              <thead className="bg-gray-50 sticky top-0 z-10">
                <tr className="border-b">
                  <th className="text-right p-2 text-xs font-semibold">شناسه</th>
                  <th className="text-right p-2 text-xs font-semibold">نام فایل</th>
                  <th className="text-right p-2 text-xs font-semibold">نوع</th>
                  <th className="text-right p-2 text-xs font-semibold">حجم</th>
                  <th className="text-right p-2 text-xs font-semibold">آپلود کننده</th>
                  <th className="text-right p-2 text-xs font-semibold">تاریخ</th>
                  <th className="text-right p-2 text-xs font-semibold">عملیات</th>
                </tr>
              </thead>
              <tbody>
                {mediaItems.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="p-8 text-center text-gray-500">
                      هیچ فایلی یافت نشد
                    </td>
                  </tr>
                ) : (
                  mediaItems.map((item) => (
                    <tr key={item.id} className="border-b hover:bg-gray-50">
                      <td className="p-2 text-sm">
                        <span className="block max-w-[80px] truncate" title={item.id}>{item.id}</span>
                      </td>
                      <td className="p-2 text-sm">
                        <div>
                          <div className="font-medium max-w-[200px] truncate" title={item.fileName}>{item.fileName}</div>
                          <div className="text-xs text-gray-500 max-w-[200px] truncate" title={item.originalName}>{item.originalName}</div>
                        </div>
                      </td>
                      <td className="p-2 text-sm">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          item.type === 'image' ? 'bg-green-100 text-green-800' :
                          item.type === 'video' ? 'bg-purple-100 text-purple-800' :
                          item.type === 'document' ? 'bg-blue-100 text-blue-800' :
                          'bg-orange-100 text-orange-800'
                        }`}>
                          {item.type === 'image' ? 'تصویر' :
                           item.type === 'video' ? 'ویدیو' :
                           item.type === 'document' ? 'سند' : 'صوت'}
                        </span>
                      </td>
                      <td className="p-2 text-sm font-medium">
                        {formatFileSize(item.size)}
                      </td>
                      <td className="p-2 text-sm">
                        <span className="block max-w-[150px] truncate" title={item.uploadedBy}>{item.uploadedBy}</span>
                      </td>
                      <td className="p-2 text-sm">
                        <span className="block max-w-[120px] truncate" title={item.uploadedAt}>
                          {new Date(item.uploadedAt).toLocaleDateString('fa-IR', {
                            year: 'numeric',
                            month: '2-digit',
                            day: '2-digit',
                            hour: '2-digit',
                            minute: '2-digit'
                          })}
                        </span>
                      </td>
                      <td className="p-2 text-xs">
                        <div className="flex gap-1 flex-wrap">
                          <Button size="sm" variant="outline" onClick={() => handleEdit(item)} className="text-xs px-2 py-1 h-auto">
                            ویرایش
                          </Button>
                          <Button size="sm" variant="destructive" onClick={() => handleDelete(item.id)} className="text-xs px-2 py-1 h-auto">
                            حذف
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </ResponsiveTable>
        </CardContent>
      </Card>
    </div>
  );
}


