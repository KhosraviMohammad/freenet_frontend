"use client";

import { useState, useEffect } from "react";
import { Autocomplete, TextField, Chip } from "@mui/material";
import { useGetMissionsQuery } from "@/store/api/missions";
import { useDebounce } from "@/hooks/useDebounce";
import { Mission } from "@/interfaces/mission";

interface MissionAutocompleteProps {
  value: string[];
  onChange: (value: string[]) => void;
  error?: boolean;
  helperText?: string;
  suplayerId?: string | null;
  campaignId?: string | null;
  disabled?: boolean;
}

export default function MissionAutocomplete({
  value,
  onChange,
  error,
  helperText,
  suplayerId,
  campaignId,
  disabled = false,
}: MissionAutocompleteProps) {
  const [missionSearch, setMissionSearch] = useState("");
  const debouncedMissionSearch = useDebounce(missionSearch, 500);
  const [_currentValue, _setCurrentValue] = useState<Mission[]>([])
  // Fetch missions for campaign if campaignId is provided
  const { data: campaignMissionsData, isLoading: loadingCampaignMissions } = useGetMissionsQuery(
    campaignId
      ? {
          campaignId: campaignId,
          limit: 100,
        }
      : undefined,
    {
      skip: !campaignId || disabled,
    }
  );

  // Only fetch missions if suplayerId is provided
  const { data: missionsData, isLoading: loadingMissions } = useGetMissionsQuery(
    suplayerId
      ? {
          title: debouncedMissionSearch || undefined,
          suplayerId: suplayerId,
          status: 'CHECKED',
          limit: 100,
        }
      : undefined,
    {
      skip: !suplayerId || disabled,
    }
  );
  const missions = missionsData?.data || [];
  const campaignMissions = campaignMissionsData?.data || [];

  // Use campaign missions if campaignId is provided, otherwise use suplayerId missions
  const availableMissions = missions;
  const isLoading = campaignId ? loadingCampaignMissions : loadingMissions;

  // Auto-select campaign missions when campaignId is provided and missions are loaded
  useEffect(() => {
    if (campaignId && campaignMissions.length > 0) {
      onChange(campaignMissions.map(m => m.id))
    } 
  }, [campaignMissions]);

    useEffect(() => {
    if (value) {
      const ns = availableMissions.filter(m => value.includes(m.id)) 
      const os = _currentValue.filter(m => value.includes(m.id))
      _setCurrentValue([...ns, ...os])
    } 
  }, [value]);

  // Get selected missions based on IDs from available missions
  // If campaignId is provided, use campaign missions, otherwise filter from available missions
  
  console.log("selectedMissions", availableMissions, value)
  return (
    <Autocomplete
      multiple
      disabled={disabled}
      options={availableMissions}
      getOptionLabel={(option) => option.title || ""}
      isOptionEqualToValue={(option, value) => option.id === value.id}
      value={_currentValue}
      onChange={(_, newValue) => {
        onChange(newValue.map((m) => m.id));
      }}
      onInputChange={(_, newInputValue) => {
        setMissionSearch(newInputValue);
      }}
      loading={isLoading}
      renderInput={(params) => (
        <TextField
          {...params}
          label="ماموریت‌ها (اختیاری)"
          variant="outlined"
          size="small"
          placeholder={
            disabled || (!suplayerId && !campaignId)
              ? campaignId ? "در حال بارگذاری مأموریت‌های کمپین..." : "ابتدا ساپلایر یا کمپین را انتخاب کنید"
              : "جستجو و انتخاب ماموریت..."
          }
          error={error}
          helperText={
            disabled || (!suplayerId && !campaignId)
              ? campaignId ? "" : "برای انتخاب ماموریت، ابتدا ساپلایر یا کمپین را انتخاب کنید"
              : helperText
          }
          sx={{
            "& .MuiOutlinedInput-root": {
              borderRadius: 1,
            },
          }}
        />
      )}
      renderTags={(value, getTagProps) =>
        value.map((option, index) => (
          <Chip
            {...getTagProps({ index })}
            key={option.id}
            label={option.title}
            size="small"
          />
        ))
      }
      renderOption={(props, option) => (
        <li {...props} key={option.id}>
          {option.title || ""}
        </li>
      )}
      fullWidth
      noOptionsText={
        disabled || (!suplayerId && !campaignId)
          ? campaignId ? "مأموریتی برای این کمپین یافت نشد" : "ابتدا ساپلایر یا کمپین را انتخاب کنید"
          : "ماموریتی یافت نشد"
      }
      loadingText="در حال بارگذاری..."
    />
  );
}

