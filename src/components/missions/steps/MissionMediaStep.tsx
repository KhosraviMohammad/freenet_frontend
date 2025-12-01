'use client';

import { Control, FieldErrors, UseFormSetValue, UseFormWatch } from 'react-hook-form';
import { Box } from '@mui/material';
import { useGetMissionConfigsQuery, useGetMissionTypeConfigQuery } from '@/store/api/missions';
import { useGetMyFilesQuery } from '@/store/api/media';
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
            initialId={media?.source || undefined}

          />
        </>
      )}
    </Box>
  );
}

