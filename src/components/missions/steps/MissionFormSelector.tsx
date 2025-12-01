"use client";

import { Controller, Control, FieldErrors } from "react-hook-form";
import { Paper, Typography, Button } from "@mui/material";
import { ExternalLink } from "lucide-react";
import { toast } from "sonner";
import FormAutocomplete from "@/components/global/FormAutocomplete";

import type { CreateMissionFormData } from "../schemas/missionFormSchema";

interface MissionFormSelectorProps {
  control: Control<CreateMissionFormData>;
  selectedTypeId?: string | null;
  errors: FieldErrors<CreateMissionFormData>;
  initialId?: string | null;
}

export default function MissionFormSelector({
  control,
  selectedTypeId,
  errors,
  initialId,
}: MissionFormSelectorProps) {

  const handleCreateForm = () => {
    const token =
      typeof window !== "undefined"
        ? localStorage.getItem("access_token") ||
          sessionStorage.getItem("access_token")
        : null;
    if (!token) {
      toast.error("لطفا ابتدا وارد سیستم شوید");
      return;
    }
    const formBuilderUrl = `https://freenetstaging.lotustel.ir/form-builder/auth/handoff?token=${token}`;
    window.open(formBuilderUrl, "_blank");
  };




  return (
    <Paper
      sx={{ p: 2, bgcolor: "error.50", border: 1, borderColor: "error.200" }}
    >
      <Typography
        variant="subtitle2"
        fontWeight="bold"
        color="error.dark"
        sx={{ mb: 1 }}
      >
        انتخاب فرم
      </Typography>
      <Typography
        variant="caption"
        color="error.main"
        sx={{ mb: 2, display: "block" }}
      >
        می‌توانید از فرم‌های موجود انتخاب کنید یا فرم جدید ایجاد کنید
      </Typography>

      <Controller
        name="media"
        control={control}
        render={({ field }) => (
          <FormAutocomplete
            valueId={field.value?.source || null}
            onChange={(formId) => {
              field.onChange({
                name: "",
                source: formId || "",
                metaType: "form",
              });
            }}
            error={!!errors.media}
            helperText={errors.media?.message}
            label="فرم موجود"
            searchPlaceholder="جستجوی فرم..."
            fullWidth
            initialId={initialId}
          />
        )}
      />

      <Button
        variant="contained"
        onClick={handleCreateForm}
        startIcon={<ExternalLink size={18} />}
        sx={{
          mt: 2,
          bgcolor: "#800020",
          "&:hover": {
            bgcolor: "#600010",
          },
        }}
      >
        ایجاد فرم جدید
      </Button>
    </Paper>
  );
}
