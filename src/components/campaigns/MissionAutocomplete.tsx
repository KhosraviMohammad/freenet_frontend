"use client";

import { useState } from "react";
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
  disabled?: boolean;
}

export default function MissionAutocomplete({
  value,
  onChange,
  error,
  helperText,
  suplayerId,
  disabled = false,
}: MissionAutocompleteProps) {
  const [missionSearch, setMissionSearch] = useState("");
  const debouncedMissionSearch = useDebounce(missionSearch, 500);
  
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

  // Get selected missions based on IDs
  const selectedMissions = missions.filter((m) => value?.includes(m.id));

  return (
    <Autocomplete
      multiple
      disabled={disabled || !suplayerId}
      options={missions}
      getOptionLabel={(option) => option.title || ""}
      isOptionEqualToValue={(option, value) => option.id === value.id}
      value={selectedMissions}
      onChange={(_, newValue) => {
        onChange(newValue.map((m) => m.id));
      }}
      onInputChange={(_, newInputValue) => {
        setMissionSearch(newInputValue);
      }}
      loading={loadingMissions}
      renderInput={(params) => (
        <TextField
          {...params}
          label="ماموریت‌ها (اختیاری)"
          variant="outlined"
          size="small"
          placeholder={
            disabled || !suplayerId
              ? "ابتدا ساپلایر را انتخاب کنید"
              : "جستجو و انتخاب ماموریت..."
          }
          error={error}
          helperText={
            disabled || !suplayerId
              ? "برای انتخاب ماموریت، ابتدا ساپلایر را انتخاب کنید"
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
        disabled || !suplayerId
          ? "ابتدا ساپلایر را انتخاب کنید"
          : "ماموریتی یافت نشد"
      }
      loadingText="در حال بارگذاری..."
    />
  );
}

