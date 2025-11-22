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
} from "@mui/material";
import SearchableAutocomplete from "@/components/global/SearchableAutocomplete";
import { MissionType } from "@/interfaces/mission";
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
  triggerValidation?: () => Promise<boolean>;
  pointId?: string | null;
  suplayerId?: string | null;
}

export default function MissionBasicInfoStep({
  control,
  errors,
  triggerValidation,
  pointId,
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

      <Box sx={{ display: "flex", gap: 2 }}>
        <Controller
          name="typeId"
          control={control}
          render={({ field }) => {
            const useMissionTypesQuery = () => ({
              data: { data: missionConfigs?.missionTypes || [] },
              isLoading: loadingConfigs,
              error: undefined,
            });

            return (
              <SearchableAutocomplete<MissionType>
                useQuery={useMissionTypesQuery}
                getOptionLabel={(option) => option.name || ""}
                isOptionEqualToValue={(option, value) => option.id === value.id}
                valueId={field.value ? field.value : null}
                onChange={(newValue) => {
                  field.onChange(newValue ? newValue.id : "");
                }}
                label="نوع ماموریت *"
                error={!!errors.typeId}
                helperText={errors.typeId?.message}
                searchPlaceholder="جستجوی نوع ماموریت..."
                noOptionsText="نوع ماموریتی یافت نشد"
                loadingText="در حال بارگذاری..."
                limit={100}
                fullWidth
              />
            );
          }}
        />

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
      </Box>

      {isAdmin && (
        <Box sx={{ display: "flex", gap: 2 }}>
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
        name="view"
        control={control}
        render={({ field }) => (
          <TextField
            {...field}
            label="تعداد بازدید"
            variant="outlined"
            type="number"
            fullWidth
            size="small"
            inputProps={{ min: 1 }}
            error={!!errors.view}
            helperText={errors.view?.message}
            onChange={(e) =>
              field.onChange(e.target.value ? Number(e.target.value) : 1)
            }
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
