"use client";

import {
  Controller,
  Control,
  FieldErrors,
  useWatch,
} from "react-hook-form";
import {
  Box,
  TextField,
  FormControlLabel,
  Switch,
  Checkbox,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  FormHelperText,
  Paper,
  Typography,
  CircularProgress,
} from "@mui/material";
import {
  useGetMissionConfigsQuery,
  useGetMissionTypeConfigQuery,
} from "@/store/api/missions";
import { useGetGroupsQuery } from "@/store/api/userManagement";
import MissionFormSelector from "./MissionFormSelector";

import type { CreateMissionFormData } from "../schemas/missionFormSchema";

interface MissionConfigStepProps {
  control: Control<CreateMissionFormData>;
  errors: FieldErrors<CreateMissionFormData>;
  triggerValidation?: () => Promise<boolean>;
  disabledFields?: string[];
}

export default function MissionConfigStep({
  control,
  errors,
  disabledFields = [],
}: MissionConfigStepProps) {
  const selectedTypeId = useWatch({ control, name: "typeId" });
  const isDefault = useWatch({ control, name: "isDefault" });
  const isScheduling = useWatch({ control, name: "isScheduling" });
  const isConditionable = useWatch({ control, name: "isConditionable" });
  const isMarketingSelection = useWatch({ control, name: "isMarketingSelection" });
  const missionContextConditionId = useWatch({ control, name: "missionContextConditionId" });
  const userGroupIds = useWatch({ control, name: "userGroupIds" }) || [];

  console.log(errors);
  // Redux API queries
  const { data: missionConfigs } = useGetMissionConfigsQuery();
  const { data: selectedTypeConfig } = useGetMissionTypeConfigQuery(
    selectedTypeId || "",
    {
      skip: !selectedTypeId,
    }
  );

  const { data: groups = [], isLoading: loadingGroups } = useGetGroupsQuery();


  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
      {/* Default Config */}
      
      <Box sx={{ borderBottom: 1, borderColor: "divider", pb: 2 }}>
        <Controller
          name="isDefault"
          control={control}
          render={({ field }) => (
            <FormControlLabel
              control={
                <Switch
                  {...field}
                  checked={field.value ?? true}
                  color="primary"
                  disabled={disabledFields.includes('isDefault')}
                />
              }
              label="کانفیگ پیش‌فرض (بازدید)"
            />
          )}
        />

        {isDefault && (
          <Controller
            name="view"
            control={control}
            render={({ field }) => (
              <TextField
                {...field}
                label="تعداد بازدید *"
                variant="outlined"
                type="number"
                fullWidth
                size="small"
                inputProps={{ min: 1 }}
                error={!!errors.view}
                helperText={errors.view?.message}
                disabled={disabledFields.includes('view')}
                onChange={(e) =>
                  field.onChange(e.target.value ? Number(e.target.value) : 1)
                }
                sx={{ mt: 2 }}
              />
            )}
          />
        )}
      </Box>

      {/* Repetition */}
      <Box sx={{ borderBottom: 1, borderColor: "divider", pb: 2 }}>
        <Controller
          name="isRepetition"
          control={control}
          render={({ field }) => (
            <FormControlLabel
              control={
                <Switch
                  {...field}
                  checked={field.value ?? false}
                  color="primary"
                  disabled={disabledFields.includes('isRepetition')}
                />
              }
              label="قابلیت تکرار"
            />
          )}
        />
      </Box>

      {/* Scheduling */}
      <Box sx={{ borderBottom: 1, borderColor: "divider", pb: 2 }}>
        <Controller
          name="isScheduling"
          control={control}
          render={({ field }) => (
            <FormControlLabel
              control={
                <Switch
                  {...field}
                  checked={field.value ?? false}
                  color="primary"
                  disabled={disabledFields.includes('isScheduling')}
                />
              }
              label="زمان‌بندی"
            />
          )}
        />

        {isScheduling && (
          <Box sx={{ mt: 2, display: "flex", gap: 2 }}>
            <Box sx={{ flex: 1 }}>
              <Controller
                name="startTime"
                control={control}
                render={({ field }) => (
                  <TextField
                    label="زمان شروع"
                    type="time"
                    value={field.value || null}
                    onChange={(e) => field.onChange(e.target.value)}
                    fullWidth
                    size="small"
                    error={!!errors.startTime}
                    helperText={errors.startTime?.message}
                    disabled={disabledFields.includes('startTime')}
                    InputLabelProps={{
                      shrink: true,
                    }}
                    inputProps={{
                      step: 300, // 5 minutes
                    }}
                    sx={{
                      "& .MuiOutlinedInput-root": {
                        borderRadius: 1,
                      },
                    }}
                  />
                )}
              />
            </Box>
            <Box sx={{ flex: 1 }}>
              <Controller
                name="endTime"
                control={control}
                render={({ field }) => (
                  <TextField
                    label="زمان پایان"
                    type="time"
                    value={field.value || null}
                    onChange={(e) => field.onChange(e.target.value)}
                    fullWidth
                    size="small"
                    error={!!errors.endTime}
                    helperText={errors.endTime?.message}
                    disabled={disabledFields.includes('endTime')}
                    InputLabelProps={{
                      shrink: true,
                    }}
                    inputProps={{
                      step: 300, // 5 minutes
                    }}
                    sx={{
                      "& .MuiOutlinedInput-root": {
                        borderRadius: 1,
                      },
                    }}
                  />
                )}
              />
            </Box>
          </Box>
        )}
      </Box>

      {/* Condition */}
      <Box sx={{ borderBottom: 1, borderColor: "divider", pb: 2 }}>
        <Controller
          name="isConditionable"
          control={control}
          render={({ field }) => (
            <FormControlLabel
              control={
                <Switch
                  {...field}
                  checked={field.value ?? false}
                  color="primary"
                  disabled={disabledFields.includes('isConditionable')}
                />
              }
              label="شرطی"
            />
          )}
        />

        {isConditionable && selectedTypeConfig && (
          <Box sx={{ mt: 2, display: "flex", flexDirection: "column", gap: 2 }}>
            <Controller
              name="missionContextConditionId"
              control={control}
              render={({ field }) => (
                <FormControl fullWidth size="small" error={!!errors.missionContextConditionId}>
                  <InputLabel>شرط زمینه</InputLabel>
                  <Select
                    {...field}
                    label="شرط زمینه"
                    value={field.value || ""}
                    disabled={disabledFields.includes('missionContextConditionId')}
                  >
                    {selectedTypeConfig.missionContextConditions.map(
                      (condition) => (
                        <MenuItem key={condition.id} value={condition.id}>
                          {condition.name}
                        </MenuItem>
                      )
                    )}
                  </Select>
                  {errors.missionContextConditionId && (
                    <FormHelperText>{errors.missionContextConditionId.message}</FormHelperText>
                  )}
                </FormControl>
              )}
            />

            {missionContextConditionId && (
              <Controller
                name="missionOperationId"
                control={control}
                render={({ field }) => {
                  const selectedCondition =
                    selectedTypeConfig.missionContextConditions.find(
                      (c) => c.id === missionContextConditionId
                    );

                  return (
                    <FormControl fullWidth size="small" error={!!errors.missionOperationId}>
                      <InputLabel>عملیات *</InputLabel>
                      <Select
                        {...field}
                        label="عملیات *"
                        value={field.value || ""}
                        disabled={disabledFields.includes('missionOperationId')}
                      >
                        {selectedCondition?.operation.map((op) => (
                          <MenuItem key={op.id} value={op.id}>
                            {op.name}
                          </MenuItem>
                        ))}
                      </Select>
                      {errors.missionOperationId && (
                        <FormHelperText>{errors.missionOperationId.message}</FormHelperText>
                      )}
                    </FormControl>
                  );
                }}
              />
            )}

            <Controller
              name="missionConditionValue"
              control={control}
              render={({ field }) => (
                <TextField
                  {...field}
                  label="مقدار شرط *"
                  variant="outlined"
                  type="number"
                  fullWidth
                  size="small"
                  error={!!errors.missionConditionValue}
                  helperText={errors.missionConditionValue?.message}
                  disabled={disabledFields.includes('missionConditionValue')}
                  onChange={(e) =>
                    field.onChange(e.target.value ? Number(e.target.value) : 0)
                  }
                />
              )}
            />
          </Box>
        )}
      </Box>

      {/* Marketing */}
      <Box>
        <Controller
          name="isMarketingSelection"
          control={control}
          render={({ field }) => (
            <FormControlLabel
              control={
                <Switch
                  {...field}
                  checked={field.value ?? false}
                  color="primary"
                  disabled={disabledFields.includes('isMarketingSelection')}
                />
              }
              label="انتخاب بازاریابی (گروه‌های کاربری)"
            />
          )}
        />

        {isMarketingSelection && (
          <Box sx={{ mt: 2 }}>
            {loadingGroups ? (
              <CircularProgress size={20} />
            ) : groups.length === 0 ? (
              <Typography variant="body2" color="text.secondary">
                هیچ گروهی یافت نشد
              </Typography>
            ) : (
              <Controller
                name="userGroupIds"
                control={control}
                render={({ field }) => (
                  <>
                    <Paper
                      sx={{
                        p: 2,
                        maxHeight: 300,
                        overflowY: "auto",
                        border: 1,
                        borderColor: errors.userGroupIds ? "error.main" : "divider",
                      }}
                    >
                      {groups.map((group) => {
                        const groupIdStr = group.id.toString();
                        const isSelected = (field.value || []).includes(groupIdStr);

                        return (
                          <FormControlLabel
                            key={group.id}
                            control={
                              <Checkbox
                                checked={isSelected}
                                disabled={disabledFields.includes('userGroupIds')}
                                onChange={(e) => {
                                  const checked = e.target.checked;
                                  const currentIds = field.value || [];
                                  if (checked) {
                                    field.onChange([...currentIds, groupIdStr]);
                                  } else {
                                    field.onChange(
                                      currentIds.filter((id) => id !== groupIdStr)
                                    );
                                  }
                                }}
                              />
                            }
                            label={
                              <Box>
                                <Typography variant="body2">
                                  {group.name}
                                </Typography>
                                {group.description && (
                                  <Typography
                                    variant="caption"
                                    color="text.secondary"
                                  >
                                    {group.description}
                                  </Typography>
                                )}
                              </Box>
                            }
                            sx={{ display: "flex", mb: 1 }}
                          />
                        );
                      })}
                    </Paper>
                    {errors.userGroupIds && (
                      <FormHelperText error sx={{ mt: 0.5 }}>
                        {errors.userGroupIds.message}
                      </FormHelperText>
                    )}
                  </>
                )}
              />
            )}
            {userGroupIds.length > 0 && !errors.userGroupIds && (
              <Typography
                variant="caption"
                color="text.secondary"
                sx={{ mt: 1, display: "block" }}
              >
                {userGroupIds.length} گروه انتخاب شده
              </Typography>
            )}
          </Box>
        )}
      </Box>
    </Box>
  );
}
