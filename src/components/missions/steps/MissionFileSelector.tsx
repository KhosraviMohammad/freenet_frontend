"use client";

import {
  Controller,
  Control,
  UseFormSetValue,
  FieldErrors,
} from "react-hook-form";
import { Box, Typography } from "@mui/material";
import FileAutocomplete from "@/components/global/FileAutocomplete";

import type { CreateMissionFormData } from "../schemas/missionFormSchema";

interface MissionFileSelectorProps {
  control: Control<CreateMissionFormData>;
  setValue: UseFormSetValue<CreateMissionFormData>;
  errors: FieldErrors<CreateMissionFormData>;
  initialId?: string | null;
  contentType?: string; // "video" | "file" | "link";
}

export default function MissionFileSelector({
  control,
  setValue,
  errors,
  initialId,
  contentType,
}: MissionFileSelectorProps) {
  
  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
      {/* File Selection */}
      <Box>
        <Typography variant="body2" fontWeight="medium" sx={{ mb: 1 }}>
          انتخاب فایل‌های آپلود شده
        </Typography>
        <Controller
          name="media"
          control={control}
          render={({ field }) => (
            <FileAutocomplete
              valueId={field.value?.source || null}
              onChange={(fileId) => {
                field.onChange({
                  name: "",
                  source: fileId || "",
                  metaType: "file",
                });
              }}
              error={!!errors.media}
              helperText={errors.media?.message}
              label="انتخاب فایل"
              searchPlaceholder="جستجوی فایل..."
              fullWidth
              initialId={initialId || undefined}
            />
          )}
        />
      </Box>
    </Box>
  );
}
