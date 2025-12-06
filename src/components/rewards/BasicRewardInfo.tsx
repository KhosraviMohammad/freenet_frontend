"use client";

import { Controller, Control, FieldErrors, useWatch } from "react-hook-form";
import {
  TextField,
  Box,
  Typography,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from "@mui/material";
import SearchableAutocomplete from "@/components/global/SearchableAutocomplete";
import { useGetPointTypesQuery, useGetPointTypeQuery } from "@/store/api/pointTypes";
import { useGetRewardCategoriesQuery, useGetRewardCategoryQuery } from "@/store/api/rewardCategories";
import { RewardFormData, RewardStatus } from "@/schemas/reward";
import { PointType } from "@/interfaces/point";
import { RewardCategory } from "@/interfaces/reward";

interface BasicRewardInfoProps {
  control: Control<RewardFormData>;
  errors: FieldErrors<RewardFormData>;
  initialPointTypeId?: string | null;
  initialCategoryId?: string | null;
}

export default function BasicRewardInfo({
  control,
  errors,
  initialPointTypeId = null,
  initialCategoryId = null,
}: BasicRewardInfoProps) {

  const statePointTypeQuery = useGetPointTypeQuery(initialPointTypeId || "", {
    skip: !initialPointTypeId,
  });

  const stateCategoryQuery = useGetRewardCategoryQuery(initialCategoryId || "", {
    skip: !initialCategoryId,
  });

  return (
    <Box>
      <Typography variant="subtitle2" fontWeight="bold" sx={{ mb: 2 }}>
        اطلاعات پایه
      </Typography>
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        {/* ردیف 1: نام و نوع امتیاز در کنار هم */}
        <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, gap: 2 }}>
          <Box sx={{ flex: 1 }}>
            <Controller
              name="name"
              control={control}
              render={({ field }) => (
                <TextField
                  {...field}
                  label="نام جایزه"
                  variant="outlined"
                  fullWidth
                  size="small"
                  error={!!errors.name}
                  helperText={errors.name?.message}
                />
              )}
            />
          </Box>

          <Box sx={{ flex: 1 }}>
            <Controller
              name="pointTypeId"
              control={control}
              render={({ field }) => (
                <SearchableAutocomplete<PointType>
                  useQuery={useGetPointTypesQuery}
                  getOptionLabel={(option) => option.title || ""}
                  valueId={field.value || null}
                  onChange={(value) => field.onChange(value?.id || "")}
                  loadingOverride={statePointTypeQuery.isLoading}
                  label="نوع امتیاز"
                  error={!!errors.pointTypeId || !!statePointTypeQuery.error}
                  helperText={errors.pointTypeId?.message || statePointTypeQuery.error ? "خطا در بارگذاری مقدار ثبت شده" : undefined}
                  searchPlaceholder="جستجوی نوع امتیاز"
                  initialValue={statePointTypeQuery.data || null}
                />
              )}
            />
          </Box>
        </Box>

        {/* ردیف 2: مقدار امتیاز و دسته‌بندی در کنار هم */}
        <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, gap: 2 }}>
          <Box sx={{ flex: 1 }}>
            <Controller
              name="pointAmount"
              control={control}
              render={({ field }) => (
                <TextField
                  {...field}
                  label="مقدار امتیاز مورد نیاز"
                  variant="outlined"
                  type="number"
                  fullWidth
                  size="small"
                  error={!!errors.pointAmount}
                  helperText={errors.pointAmount?.message}
                  onChange={(e) =>
                    field.onChange(e.target.value ? Number(e.target.value) : 0)
                  }
                />
              )}
            />
          </Box>

          <Box sx={{ flex: 1 }}>
            <Controller
              name="categoryId"
              control={control}
              render={({ field }) => (
                <SearchableAutocomplete<RewardCategory>
                  useQuery={useGetRewardCategoriesQuery}
                  getOptionLabel={(option) => option.name || ""}
                  valueId={field.value || null}
                  onChange={(value) => field.onChange(value?.id || "")}
                  loadingOverride={stateCategoryQuery.isLoading}
                  label="دسته‌بندی (اختیاری)"
                  error={!!errors.categoryId || !!stateCategoryQuery.error}
                  helperText={errors.categoryId?.message || stateCategoryQuery.error ? "خطا در بارگذاری مقدار ثبت شده" : undefined}
                  searchPlaceholder="جستجوی دسته‌بندی"
                  initialValue={stateCategoryQuery.data || null}
                />
              )}
            />
          </Box>
        </Box>

        {/* ردیف 3: وضعیت */}
        <Box>
          <Controller
            name="status"
            control={control}
            render={({ field }) => (
              <FormControl fullWidth size="small">
                <InputLabel>وضعیت</InputLabel>
                <Select {...field} label="وضعیت">
                  <MenuItem value={RewardStatus.PENDING}>در انتظار</MenuItem>
                  <MenuItem value={RewardStatus.ACTIVE}>فعال</MenuItem>
                </Select>
              </FormControl>
            )}
          />
        </Box>

        {/* ردیف 4: توضیحات به صورت تکی */}
        <Box>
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
              />
            )}
          />
        </Box>
      </Box>
    </Box>
  );
}

