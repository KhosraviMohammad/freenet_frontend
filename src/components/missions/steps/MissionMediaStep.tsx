'use client';

import { useState } from 'react';
import { Controller, Control, FieldErrors, UseFormSetValue, UseFormWatch } from 'react-hook-form';
import {
  Box,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Paper,
  Typography,
  Button,
  CircularProgress,
  Divider,
} from '@mui/material';
import { Upload, CheckCircle2 } from 'lucide-react';
import { fileService } from '@/services/files';
import { toast } from 'sonner';
import { useGetMyFilesQuery } from '@/store/api/media';

import type { CreateMissionFormData } from '../schemas/missionFormSchema';

interface MissionMediaStepProps {
  control: Control<CreateMissionFormData>;
  errors: FieldErrors<CreateMissionFormData>;
  watch: UseFormWatch<CreateMissionFormData>;
  setValue: UseFormSetValue<CreateMissionFormData>;
  triggerValidation?: () => Promise<boolean>;
}

export default function MissionMediaStep({
  control,
  errors,
  watch,
  setValue,
}: MissionMediaStepProps) {
  const [uploadingFile, setUploadingFile] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const media = watch('media');

  // Redux API query
  const { data: availableFiles = [], isLoading: loadingFiles, refetch: refetchFiles } = useGetMyFilesQuery();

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
      refetchFiles();
    } catch (error) {
      console.error('Upload error:', error);
      toast.error('خطا در آپلود فایل');
    } finally {
      setUploadingFile(false);
    }
  };

  const handleFileSelect = (fileName: string) => {
    const selectedFile = availableFiles.find(f => f.fileName === fileName);
    if (selectedFile) {
      setValue('media', {
        name: selectedFile.fileName,
        source: selectedFile.publicUrl,
        metaType: selectedFile.mimeType,
      });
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
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
      {/* File Upload */}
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

      {/* File Selection */}
      <Box>
        <Typography variant="body2" fontWeight="medium" sx={{ mb: 1 }}>
          یا انتخاب از فایل‌های آپلود شده
        </Typography>
        <Controller
          name="media"
          control={control}
          render={({ field }) => (
            <FormControl fullWidth size="small">
              <InputLabel>انتخاب فایل</InputLabel>
              <Select
                value={field.value?.name || ''}
                label="انتخاب فایل"
                onChange={(e) => {
                  handleFileSelect(e.target.value);
                }}
                disabled={loadingFiles}
              >
                {availableFiles.map((file) => (
                  <MenuItem key={file.fileName} value={file.fileName}>
                    {file.originalName || file.fileName} ({fileService.formatFileSize(file.size)})
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          )}
        />
      </Box>

      {/* Media Info Display */}
      {media && (
        <Paper sx={{ p: 2, bgcolor: 'error.50', border: 1, borderColor: 'error.200' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
            <CheckCircle2 size={20} style={{ color: '#d32f2f' }} />
            <Typography variant="subtitle2" fontWeight="bold" color="error.dark">
              فایل انتخاب شده
            </Typography>
          </Box>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
            <Typography variant="body2">
              <strong>نام:</strong> {media.name}
            </Typography>
            <Typography variant="body2" sx={{ wordBreak: 'break-all' }}>
              <strong>آدرس:</strong> {media.source}
            </Typography>
            <Typography variant="body2">
              <strong>نوع:</strong> {media.metaType}
            </Typography>
          </Box>
        </Paper>
      )}

      {/* Manual Input */}
      <Divider />
      <Box>
        <Typography variant="body2" fontWeight="medium" sx={{ mb: 2 }}>
          ورود دستی
        </Typography>
        <Box sx={{ display: 'flex', gap: 2 }}>
          <Controller
            name="media.name"
            control={control}
            render={({ field }) => (
              <TextField
                {...field}
                label="نام فایل"
                variant="outlined"
                fullWidth
                size="small"
                placeholder="document.pdf"
                value={media?.name || ''}
                onChange={(e) => {
                  setValue('media', {
                    ...(media || { source: '', metaType: '' }),
                    name: e.target.value,
                  });
                }}
              />
            )}
          />
          <Controller
            name="media.source"
            control={control}
            render={({ field }) => (
              <TextField
                {...field}
                label="آدرس فایل"
                variant="outlined"
                fullWidth
                size="small"
                placeholder="https://example.com/file.pdf"
                value={media?.source || ''}
                onChange={(e) => {
                  setValue('media', {
                    ...(media || { name: '', metaType: '' }),
                    source: e.target.value,
                  });
                }}
              />
            )}
          />
          <Controller
            name="media.metaType"
            control={control}
            render={({ field }) => (
              <TextField
                {...field}
                label="نوع فایل"
                variant="outlined"
                fullWidth
                size="small"
                placeholder="application/pdf"
                value={media?.metaType || ''}
                onChange={(e) => {
                  setValue('media', {
                    ...(media || { name: '', source: '' }),
                    metaType: e.target.value,
                  });
                }}
              />
            )}
          />
        </Box>
      </Box>
    </Box>
  );
}

