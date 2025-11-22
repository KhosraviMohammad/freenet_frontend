"use client";

import {
  Controller,
  Control,
  FieldErrors,
  UseFormWatch,
} from "react-hook-form";
import {
  Box,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  FormHelperText,
} from "@mui/material";
import SearchableAutocomplete from "@/components/global/SearchableAutocomplete";
import { Point } from "@/interfaces/point";
import { AdminProvider, AdminProviderFilters } from "@/interfaces/provider";
import { useGetMissionConfigsQuery } from "@/store/api/missions";
import { useGetAdminProvidersQuery } from "@/store/api/userManagement";
import { useGetPointsQuery, useGetPointQuery } from "@/store/api/points/points";
import { usePermissions } from "@/hooks/usePermissions";
import { useEffect } from "react";

import type { CreateMissionFormData } from "../schemas/missionFormSchema";

interface MissionBasicInfoStepProps {
  control: Control<CreateMissionFormData>;
  errors: FieldErrors<CreateMissionFormData>;
  pointId?: string | null;
  suplayerId?: string | null;
  typeId?: string | null;
}

export default function MissionBasicInfoStep({
  control,
  errors,
  pointId,
  typeId,
  suplayerId,
}: MissionBasicInfoStepProps) {
  const { role } = usePermissions();
  const isAdmin = role === "SYSTEM_ADMIN";
  const { data: missionConfigs, isLoading: loadingConfigs } =
    useGetMissionConfigsQuery();

    const providerDetailsStateQuery = useGetAdminProvidersQuery(undefined, {
    skip: !isAdmin,
  });

  const pointDetailsStateQuery = useGetPointQuery(pointId || "", {
    skip: !pointId,
  });


  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
      <Box sx={{ display: "flex", flexDirection: { xs: "column", md: "row" }, gap: 2 }}>
        <Controller
          name="title"
          control={control}
          render={({ field }) => (
            <TextField
              {...field}
              label="عنوان *"
              variant="outlined"
              fullWidth
              size="small"
              error={!!errors.title}
              helperText={errors.title?.message}
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: 1,
                },
              }}
            />
          )}
        />

        <Controller
          name="typeId"
          control={control}
          render={({ field }) => (
            <FormControl fullWidth size="small" error={!!errors.typeId}>
              <InputLabel>نوع ماموریت *</InputLabel>
              <Select
                {...field}
                label="نوع ماموریت *"
                value={field.value}
                disabled={loadingConfigs}
              >
                {missionConfigs?.missionTypes.map((type) => (
                  <MenuItem key={type.id} value={type.id}>
                    {type.name}
                  </MenuItem>
                ))}
              </Select>
              {errors.typeId && (
                <FormHelperText>{errors.typeId.message}</FormHelperText>
              )}
            </FormControl>
          )}
        />
      </Box>

      {isAdmin && (
        <Box sx={{ display: "flex", flexDirection: { xs: "column", md: "row" }, gap: 2 }}>
          <Controller
            name="pointId"
            control={control}
            render={({ field }) => (
              <SearchableAutocomplete<Point>
                useQuery={useGetPointsQuery}
                getOptionLabel={(option) => option.title || ""}
                valueId={field.value || null}
                onChange={(value) => field.onChange(value?.id || "")}
                label="شناسه امتیاز"
                error={!!errors.pointId || !!pointDetailsStateQuery.error}
                helperText={
                  errors.pointId?.message ||
                  (pointDetailsStateQuery.error
                    ? "خطا در بارگذاری مقدار ثبت شده"
                    : undefined)
                }
                searchPlaceholder="جستجوی امتیاز..."
                limit={25}
                queryParams={{ isActive: true }}
                initialValue={pointDetailsStateQuery.data}
                initialValueMarkerLabel="انتخاب اولیه"
                loadingOverride={pointDetailsStateQuery.isLoading}
                fullWidth
              />
            )}
          />

          <Controller
            name="suplayerId"
            control={control}
            render={({ field }) => {
              return (
                <SearchableAutocomplete<AdminProvider>
                  useQuery={useGetAdminProvidersQuery}
                  getOptionLabel={(option) =>
                    `${option.company_name} - ${option.user.name} ${option.user.family}`
                  }
                  isOptionEqualToValue={(option, value) =>
                    option.id === value.id
                  }
                  valueId={field.value ? field.value : null}
                  onChange={(newValue) => {
                    field.onChange(newValue ? newValue.id : "");
                  }}
                  label="شناسه ساپلایر"
                  // error={!!errors.suplayerId || !!providersError}
                  // helperText={
                  //   errors.suplayerId?.message ||
                  //   (providersError ? 'خطا در بارگذاری لیست تامین‌کنندگان' : undefined)
                  // }
                  searchPlaceholder="جستجوی کاربر..."
                  limit={25}
                  // initialValue={initialSupplier || null}
                  // initialValueMarkerLabel="انتخاب اولیه"
                  // loadingOverride={loadingProviders}
                  fullWidth
                />
              );
            }}
          />
        </Box>
      )}

      <Controller
        name="missionTargetTypeId"
        control={control}
        render={({ field }) => (
          <FormControl fullWidth size="small">
            <InputLabel>نوع هدف</InputLabel>
            <Select {...field} label="نوع هدف" value={field.value || ""}>
              <MenuItem value="">هیچکدام</MenuItem>
              {missionConfigs?.missionTargetTypes.map((type) => (
                <MenuItem key={type.id} value={type.id}>
                  {type.name}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        )}
      />

      <Controller
        name="targetDescription"
        control={control}
        render={({ field }) => (
          <TextField
            {...field}
            label="توضیحات هدف"
            variant="outlined"
            fullWidth
            multiline
            rows={3}
            size="small"
            error={!!errors.targetDescription}
            helperText={errors.targetDescription?.message}
            sx={{
              "& .MuiOutlinedInput-root": {
                borderRadius: 1,
              },
            }}
          />
        )}
      />

      <Controller
        name="description"
        control={control}
        render={({ field }) => (
          <TextField
            {...field}
            label="توضیحات"
            variant="outlined"
            fullWidth
            multiline
            rows={3}
            size="small"
            error={!!errors.description}
            helperText={errors.description?.message}
            sx={{
              "& .MuiOutlinedInput-root": {
                borderRadius: 1,
              },
            }}
          />
        )}
      />
    </Box>
  );
}
