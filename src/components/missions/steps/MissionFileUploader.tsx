'use client';

import { useState } from 'react';
import {
  Box,
  Paper,
  Typography,
  Button,
  CircularProgress,
} from '@mui/material';
import { Upload } from 'lucide-react';
import { fileService } from '@/services/files';
import { toast } from 'sonner';
import { UseFormSetValue } from 'react-hook-form';

import type { CreateMissionFormData } from '../schemas/missionFormSchema';

interface MissionFileUploaderProps {
  setValue: UseFormSetValue<CreateMissionFormData>;
  onUploadSuccess?: () => void;
}

export default function MissionFileUploader({
  setValue,
  onUploadSuccess,
}: MissionFileUploaderProps) {
  const [uploadingFile, setUploadingFile] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  const handleFileUpload = async (file: File) => {
    if (!fileService.validateFileType(file)) {
      toast.error('نوع فایل نامعتبر است');
      return;
    }

    if (!fileService.validateFileSize(file, 100)) {
      toast.error('حجم فایل بیش از حد مجاز است');
      return;
    }

    try {
      setUploadingFile(true);
      const response = await fileService.uploadFile(file);
      setValue('media', {
        name: response.fileName,
        source: response.publicUrl,
        metaType: response.contentType,
      });
      toast.success('فایل با موفقیت آپلود شد');
      onUploadSuccess?.();
    } catch (error) {
      console.error('Upload error:', error);
      toast.error('خطا در آپلود فایل');
    } finally {
      setUploadingFile(false);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      handleFileUpload(files[0]);
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const files = e.dataTransfer.files;
    if (files && files.length > 0) {
      handleFileUpload(files[0]);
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

  return (
    <Box>
      <Typography variant="body2" fontWeight="medium" sx={{ mb: 1 }}>
        آپلود فایل جدید
      </Typography>
      <Paper
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        sx={{
          p: 3,
          textAlign: 'center',
          border: 2,
          borderStyle: 'dashed',
          borderColor: isDragging ? 'primary.main' : 'divider',
          bgcolor: isDragging ? 'action.hover' : 'grey.50',
          cursor: 'pointer',
          opacity: uploadingFile ? 0.5 : 1,
          '&:hover': {
            borderColor: 'primary.main',
          },
        }}
      >
        <input
          type="file"
          id="mission-file-upload"
          style={{ display: 'none' }}
          onChange={handleFileChange}
          accept="image/*,video/*,.pdf"
          disabled={uploadingFile}
        />
        <Upload size={48} style={{ margin: '0 auto 16px', display: 'block', color: '#999' }} />
        <Typography variant="body2" sx={{ mb: 1 }}>
          فایل را اینجا بکشید یا برای انتخاب فایل کلیک کنید
        </Typography>
        <Typography variant="caption" color="text.secondary" sx={{ mb: 2, display: 'block' }}>
          فرمت‌های مجاز: تصویر، ویدیو، PDF (حداکثر 100 MB)
        </Typography>
        <Button
          variant="outlined"
          onClick={() => document.getElementById('mission-file-upload')?.click()}
          disabled={uploadingFile}
          startIcon={uploadingFile ? <CircularProgress size={16} /> : <Upload size={18} />}
        >
          {uploadingFile ? 'در حال آپلود...' : 'انتخاب فایل'}
        </Button>
      </Paper>
    </Box>
  );
}

