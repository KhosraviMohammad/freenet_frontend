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
}

export default function MissionAutocomplete({
  value,
  onChange,
  error,
  helperText,
}: MissionAutocompleteProps) {
  const [missionSearch, setMissionSearch] = useState("");
  const debouncedMissionSearch = useDebounce(missionSearch, 500);
  const { data: missionsData, isLoading: loadingMissions } = useGetMissionsQuery({
    title: debouncedMissionSearch || undefined,
    limit: 100,
  });
  const missions = missionsData?.data || [];

  // Get selected missions based on IDs
  const selectedMissions = missions.filter((m) => value?.includes(m.id));

  return (
    <Autocomplete
      multiple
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
          placeholder="جستجو و انتخاب ماموریت..."
          error={error}
          helperText={helperText}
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
      noOptionsText="ماموریتی یافت نشد"
      loadingText="در حال بارگذاری..."
    />
  );
}

