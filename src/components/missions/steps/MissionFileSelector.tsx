"use client";

import {
  Controller,
  Control,
  UseFormSetValue,
  FieldErrors,
} from "react-hook-form";
import {
  Box,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Typography,
  FormHelperText,
} from "@mui/material";
import { fileService } from "@/services/files";
import { useGetMyFilesQuery } from "@/store/api/media";

import type { CreateMissionFormData } from "../schemas/missionFormSchema";

interface MissionFileSelectorProps {
  control: Control<CreateMissionFormData>;
  setValue: UseFormSetValue<CreateMissionFormData>;
  errors: FieldErrors<CreateMissionFormData>;
}

export default function MissionFileSelector({
  control,
  setValue,
  errors,
}: MissionFileSelectorProps) {
  // Redux API query
  const filesStateQuery = useGetMyFilesQuery();

  const handleFileSelect = (fileName: string) => {
    const selectedFile = filesStateQuery.data?.files?.find(
      (f) => f.fileName === fileName
    );
    if (selectedFile) {
      setValue("media", {
        name: selectedFile.fileName,
        source: selectedFile.publicUrl,
        metaType: selectedFile.mimeType,
      });
    }
  };

  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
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
                value={field.value?.name || ""}
                label="انتخاب فایل"
                onChange={(e) => {
                  handleFileSelect(e.target.value);
                }}
                disabled={filesStateQuery.isLoading}
              >
                {filesStateQuery.data?.files?.map?.((file) => (
                  <MenuItem key={file.fileName} value={file.fileName}>
                    {file.originalName || file.fileName} (
                    {fileService.formatFileSize(file.size)})
                  </MenuItem>
                ))}
              </Select>
              {errors.media && (
                <FormHelperText error>{errors.media.message}</FormHelperText>
              )}
            </FormControl>
          )}
        />
      </Box>
    </Box>
  );
}
