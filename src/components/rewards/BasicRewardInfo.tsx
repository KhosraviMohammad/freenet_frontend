"use client";

import { Controller, Control, FieldErrors } from "react-hook-form";
import {
  TextField,
  Autocomplete,
  Box,
  Typography,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from "@mui/material";
import { useGetPointTypesQuery } from "@/store/api/pointTypes";
import { RewardFormData, RewardStatus } from "@/schemas/reward";

interface BasicRewardInfoProps {
  control: Control<RewardFormData>;
  errors: FieldErrors<RewardFormData>;
}

export default function BasicRewardInfo({
  control,
  errors,
}: BasicRewardInfoProps) {
  const { data: pointTypesResponse } = useGetPointTypesQuery({ limit: 1000 });
  const pointTypes = pointTypesResponse?.data || [];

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
                <Autocomplete
                  options={pointTypes}
                  getOptionLabel={(option) => option.title || ""}
                  isOptionEqualToValue={(option, value) => option.id === value.id}
                  value={pointTypes.find((pt) => pt.id === field.value) || null}
                  onChange={(_, newValue) => {
                    field.onChange(newValue?.id || "");
                  }}
                  fullWidth
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      label="نوع امتیاز"
                      variant="outlined"
                      size="small"
                      error={!!errors.pointTypeId}
                      helperText={errors.pointTypeId?.message}
                    />
                  )}
                  noOptionsText="نوع امتیازی یافت نشد"
                />
              )}
            />
          </Box>
        </Box>

        {/* ردیف 2: مقدار امتیاز و وضعیت در کنار هم */}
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
                  inputProps={{ min: 1 }}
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
        </Box>

        {/* ردیف 3: توضیحات به صورت تکی */}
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
