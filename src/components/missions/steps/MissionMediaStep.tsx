'use client';

import { useState } from 'react';
import { Control, FieldErrors, UseFormSetValue, UseFormWatch } from 'react-hook-form';
import { Box, Button, Dialog, DialogContent, DialogTitle, IconButton } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import VisibilityIcon from '@mui/icons-material/Visibility';
import { useGetMissionConfigsQuery, useGetMissionTypeConfigQuery } from '@/store/api/missions';
import { useGetMyFilesQuery, useLazyGetPresignedUrlQuery } from '@/store/api/media';
import { MissionMedia } from '@/interfaces/mission';
import MissionFileUploader from './MissionFileUploader';
import MissionFileSelector from './MissionFileSelector';
import MissionFormSelector from './MissionFormSelector';

import type { CreateMissionFormData } from '../schemas/missionFormSchema';

interface MissionMediaStepProps {
  control: Control<CreateMissionFormData>;
  errors: FieldErrors<CreateMissionFormData>;
  watch: UseFormWatch<CreateMissionFormData>;
  setValue: UseFormSetValue<CreateMissionFormData>;
  triggerValidation?: () => Promise<boolean>;
  media?: MissionMedia | null
}

export default function MissionMediaStep({
  control,
  errors,
  watch,
  setValue,
  media
}: MissionMediaStepProps) {
  const selectedTypeId = watch('typeId');

  // Redux API queries
  const { data: missionConfigs } = useGetMissionConfigsQuery();
  const { data: selectedTypeConfig } = useGetMissionTypeConfigQuery(selectedTypeId || '', {
    skip: !selectedTypeId,
  });
  const filesStateQuery = useGetMyFilesQuery();

  // Get contentType from selected mission type
  const getContentType = (): string | undefined => {
    if (!selectedTypeId || !missionConfigs) return undefined;
    const selectedType = missionConfigs.missionTypes.find(t => t.id === selectedTypeId);
    return selectedType?.contentType || selectedTypeConfig?.missionType?.contentType;
  };

  const contentType = getContentType();
  const isLinkType = contentType === 'link';

  const [previewOpen, setPreviewOpen] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const selectedMedia = watch('media');
  
  const selectedFile = filesStateQuery.data?.files.find(f => f.id === selectedMedia?.source);
  const [triggerGetPresignedUrl, { isLoading: isPreviewLoading }] = useLazyGetPresignedUrlQuery();

  const handleOpenPreview = async () => {
    if (!selectedFile) return;
    try {
      const { presignedUrl } = await triggerGetPresignedUrl({ fileName: selectedFile.fileName }).unwrap();
      setPreviewUrl(presignedUrl);
      setPreviewOpen(true);
    } catch (error) {
      console.error('Failed to get presigned URL:', error);
    }
  };

  const handleClosePreview = () => {
    setPreviewOpen(false);
    setPreviewUrl(null);
  };

  const handleUploadSuccess = async () => {
    await filesStateQuery.refetch();
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
      {isLinkType ? (
        <MissionFormSelector
          control={control}
          selectedTypeId={selectedTypeId}
          errors={errors}
          initialId={media?.source || undefined}
        />
      ) : (
        <>
          {/* File Upload */}
          <MissionFileUploader
            setValue={setValue}
            onUploadSuccess={handleUploadSuccess}
          />

          {/* File Selection */}
          <MissionFileSelector
            control={control}
            setValue={setValue}
            errors={errors}
            contentType={contentType}
            initialId={media?.source || undefined}
          />

          {selectedFile && (
            <>
              <Button
                variant="outlined"
                startIcon={<VisibilityIcon />}
                onClick={handleOpenPreview}
                disabled={isPreviewLoading}
                sx={{ alignSelf: 'flex-start' }}
              >
                {isPreviewLoading ? 'در حال دریافت لینک...' : 'مشاهده فایل انتخاب شده'}
              </Button>

              <Dialog
                open={previewOpen}
                onClose={handleClosePreview}
                maxWidth="md"
                fullWidth
              >
                <DialogTitle sx={{ m: 0, p: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  پیش‌نمایش فایل
                  <IconButton
                    aria-label="close"
                    onClick={handleClosePreview}
                    sx={{
                      color: (theme) => theme.palette.grey[500],
                    }}
                  >
                    <CloseIcon />
                  </IconButton>
                </DialogTitle>
                <DialogContent dividers>
                  <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '200px' }}>
                    {previewUrl && (
                      selectedFile.mimeType.startsWith('image/') ? (
                        <img
                          src={previewUrl}
                          alt={selectedFile.originalName}
                          style={{ maxWidth: '100%', maxHeight: '60vh', objectFit: 'contain' }}
                        />
                      ) : selectedFile.mimeType.startsWith('video/') ? (
                        <video
                          src={previewUrl}
                          controls
                          style={{ maxWidth: '100%', maxHeight: '60vh' }}
                        />
                      ) : (
                        <Box>فرمت فایل قابل نمایش نیست: {selectedFile.mimeType}</Box>
                      )
                    )}
                  </Box>
                </DialogContent>
              </Dialog>
            </>
          )}
        </>
      )}
    </Box>
  );
}

