'use client';

import { Controller, Control, FieldErrors, UseFormWatch } from 'react-hook-form';
import {
  Box,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from '@mui/material';
import SearchableAutocomplete from '@/components/global/SearchableAutocomplete';
import { MissionType } from '@/interfaces/mission';
import { Point } from '@/interfaces/point';
import { AdminUser } from '@/interfaces/user';
import { useGetMissionConfigsQuery } from '@/store/api/missions';
import { useGetAdminUsersQuery } from '@/store/api/userManagement';
import { useGetPointsQuery } from '@/store/api/points/points';
import { usePermissions } from '@/hooks/usePermissions';

import type { CreateMissionFormData } from '../schemas/missionFormSchema';

interface MissionBasicInfoStepProps {
  control: Control<CreateMissionFormData>;
  errors: FieldErrors<CreateMissionFormData>;
  watch: UseFormWatch<CreateMissionFormData>;
  triggerValidation?: () => Promise<boolean>;
}

export default function MissionBasicInfoStep({
  control,
  errors,
  watch,
}: MissionBasicInfoStepProps) {
  const { role } = usePermissions();
  const isAdmin = role === 'SYSTEM_ADMIN';
  const { data: missionConfigs, isLoading: loadingConfigs } = useGetMissionConfigsQuery();
  const { data: pointsData } = useGetPointsQuery({ limit: 100, isActive: true });
  const { data: users = [], isLoading: loadingUsers } = useGetAdminUsersQuery(undefined, {
    skip: !isAdmin,
  });
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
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
              '& .MuiOutlinedInput-root': {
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
              '& .MuiOutlinedInput-root': {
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
              '& .MuiOutlinedInput-root': {
                borderRadius: 1,
              },
            }}
          />
        )}
      />

      <Box sx={{ display: 'flex', gap: 2 }}>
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
                getOptionLabel={(option) => option.name || ''}
                isOptionEqualToValue={(option, value) => option.id === value.id}
                valueId={field.value ? field.value : null}
                onChange={(newValue) => {
                  field.onChange(newValue ? newValue.id : '');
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
              <Select
                {...field}
                label="نوع هدف"
                value={field.value || ''}
              >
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
        <Box sx={{ display: 'flex', gap: 2 }}>
          <Controller
            name="pointId"
            control={control}
            render={({ field }) => {
              const usePointsQuery = () => ({
                data: { data: pointsData?.data || [] },
                isLoading: false,
                error: undefined,
              });
              
              return (
                <SearchableAutocomplete<Point>
                  useQuery={usePointsQuery}
                  getOptionLabel={(option) => `${option.title} (${option.value} امتیاز)`}
                  isOptionEqualToValue={(option, value) => option.id === value.id}
                  valueId={field.value ? field.value : null}
                  onChange={(newValue) => {
                    field.onChange(newValue ? newValue.id : '');
                  }}
                  label="شناسه امتیاز"
                  searchPlaceholder="جستجوی امتیاز..."
                  noOptionsText="امتیازی یافت نشد"
                  loadingText="در حال بارگذاری..."
                  limit={100}
                  fullWidth
                />
              );
            }}
          />

          <Controller
            name="suplayerId"
            control={control}
            render={({ field }) => {
              const useUsersQuery = () => ({
                data: { data: users },
                isLoading: loadingUsers,
                error: undefined,
              });
              
              return (
                <SearchableAutocomplete<AdminUser>
                  useQuery={useUsersQuery}
                  getOptionLabel={(option) => `${option.name} ${option.family} ${option.email ? `(${option.email})` : ''}`}
                  isOptionEqualToValue={(option, value) => option.id === value.id}
                  valueId={field.value ? field.value : null}
                  onChange={(newValue) => {
                    field.onChange(newValue ? newValue.id : '');
                  }}
                  label="شناسه ساپلایر"
                  searchPlaceholder="جستجوی کاربر..."
                  noOptionsText="کاربری یافت نشد"
                  loadingText="در حال بارگذاری..."
                  limit={100}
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
            onChange={(e) => field.onChange(e.target.value ? Number(e.target.value) : 1)}
            sx={{
              '& .MuiOutlinedInput-root': {
                borderRadius: 1,
              },
            }}
          />
        )}
      />
    </Box>
  );
}

