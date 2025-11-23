"use client";

import SearchableAutocomplete from "./SearchableAutocomplete";
import { Point } from "@/interfaces/point";
import { useGetPointsQuery, useGetPointQuery } from "@/store/api/points/points";

interface PointAutocompleteProps {
  valueId?: string | null;
  onChange: (valueId: string | null) => void;
  error?: boolean;
  helperText?: string;
  disabled?: boolean;
  label?: string;
  searchPlaceholder?: string;
  noOptionsText?: string;
  loadingText?: string;
  limit?: number;
  fullWidth?: boolean;
  initialId?: string | null;
  initialValue?: Point | null;
  queryParams?: Record<string, any>;
}

/**
 * PointAutocomplete component - A specialized autocomplete for selecting points
 * 
 * @example
 * <PointAutocomplete
 *   valueId={selectedPointId}
 *   onChange={(id) => setSelectedPointId(id)}
 *   label="شناسه امتیاز"
 * />
 */
export default function PointAutocomplete({
  valueId,
  onChange,
  error = false,
  helperText,
  disabled = false,
  label = "شناسه امتیاز",
  searchPlaceholder = "جستجوی امتیاز...",
  noOptionsText = "امتیازی یافت نشد",
  loadingText = "در حال بارگذاری...",
  limit = 25,
  fullWidth = true,
  initialId,
  initialValue,
  queryParams,
}: PointAutocompleteProps) {
  // Fetch detail if initialId is provided
  const { data: pointDetail, isLoading: isLoadingDetail } = useGetPointQuery(
    initialId || '',
    {
      skip: !initialId,
    }
  );

  // Determine the initial value to use
  const resolvedInitialValue = initialValue || pointDetail || null;
  const isLoadingInitial = initialId ? isLoadingDetail : false;

  return (
    <SearchableAutocomplete<Point>
      useQuery={useGetPointsQuery}
      getOptionLabel={(option) => option.title || ""}
      isOptionEqualToValue={(option, value) => option.id === value.id}
      valueId={valueId || null}
      onChange={(value) => onChange(value?.id || null)}
      label={label}
      searchPlaceholder={searchPlaceholder}
      noOptionsText={noOptionsText}
      loadingText={loadingText}
      limit={limit}
      fullWidth={fullWidth}
      error={error}
      helperText={helperText}
      disabled={disabled}
      initialValue={resolvedInitialValue}
      initialValueMarkerLabel="انتخاب اولیه"
      loadingOverride={isLoadingInitial}
      queryParams={queryParams}
    />
  );
}

