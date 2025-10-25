'use client';

import { useState, useEffect } from 'react';
import { mediaService } from '@/services/media';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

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
      // Mock data since service is empty
      const mockData: MediaRecord[] = [
        {
          id: '1',
          fileName: 'profile-pic-001.jpg',
          originalName: 'تصویر پروفایل.jpg',
          type: 'image',
          size: 2048576,
          uploadedBy: 'احمد محمدی',
          uploadedAt: '2024-01-15',
          url: '/media/profile-pic-001.jpg'
        },
        {
          id: '2',
          fileName: 'intro-video.mp4',
          originalName: 'ویدیو معرفی.mp4',
          type: 'video',
          size: 15728640,
          uploadedBy: 'فاطمه احمدی',
          uploadedAt: '2024-01-14',
          url: '/media/intro-video.mp4'
        },
        {
          id: '3',
          fileName: 'manual.pdf',
          originalName: 'راهنمای کاربری.pdf',
          type: 'document',
          size: 5242880,
          uploadedBy: 'علی رضایی',
          uploadedAt: '2024-01-13',
          url: '/media/manual.pdf'
        }
      ];
      setMediaItems(mockData);
    } catch (error) {
      console.error('Error loading media items:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingMedia) {
        await mediaService.updateMediaItem(editingMedia.id, formData);
      } else {
        await mediaService.createMediaItem(formData);
      }
      await loadMediaItems();
      setIsDialogOpen(false);
      resetForm();
    } catch (error) {
      console.error('Error saving media item:', error);
    }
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
        await mediaService.deleteMediaItem(id);
        await loadMediaItems();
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
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">کل فایل‌ها</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">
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
        <CardHeader>
          <CardTitle>فایل‌های رسانه</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-right p-2">شناسه</th>
                  <th className="text-right p-2">نام فایل</th>
                  <th className="text-right p-2">نوع</th>
                  <th className="text-right p-2">حجم</th>
                  <th className="text-right p-2">آپلود کننده</th>
                  <th className="text-right p-2">تاریخ</th>
                  <th className="text-right p-2">عملیات</th>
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
                      <td className="p-2 text-sm">{item.id}</td>
                      <td className="p-2 text-sm">
                        <div>
                          <div className="font-medium">{item.fileName}</div>
                          <div className="text-xs text-gray-500">{item.originalName}</div>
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
                      <td className="p-2 text-sm">{item.uploadedBy}</td>
                      <td className="p-2 text-sm">{item.uploadedAt}</td>
                      <td className="p-2 text-sm">
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline" onClick={() => handleEdit(item)}>
                            ویرایش
                          </Button>
                          <Button size="sm" variant="destructive" onClick={() => handleDelete(item.id)}>
                            حذف
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}


