"use client";

import { useEffect, useState } from "react";
import {
  Autocomplete,
  TextField,
  CircularProgress,
  Box,
  Chip,
} from "@mui/material";
import { useDebounce } from "@/hooks/useDebounce";

interface SearchableAutocompleteProps<T> {
  // Query hook that accepts search parameter
  useQuery: (params: {
    search?: string;
    limit?: number;
    [key: string]: any;
  }) => {
    data?: { data: T[] };
    isLoading: boolean;
    error?: unknown;
  };
  // Get label from option
  getOptionLabel: (option: T) => string;
  // Check if two options are equal
  isOptionEqualToValue?: (option: T, value: T) => boolean;
  // Current value (object)

  // value?: T | null;


  // Current value ID (alternative to value)
  valueId?: string | null;
  // On change handler - returns the full object or just the ID
  onChange: (value: T | null) => void;
  // If true, onChange will be called with just the ID instead of the full object
  returnIdOnly?: boolean;
  // Label for the input
  label: string;
  // Error state
  error?: boolean;
  // Helper text
  helperText?: string;
  // Placeholder for search
  searchPlaceholder?: string;
  // Limit for query
  limit?: number;
  // Additional query parameters
  queryParams?: Record<string, any>;
  // Debounce delay in ms
  debounceDelay?: number;
  // Full width
  fullWidth?: boolean;
  // Size
  size?: "small" | "medium";
  // No options text
  noOptionsText?: string;
  // Loading text
  loadingText?: string;
  // Disabled state
  disabled?: boolean;
  // Override loading state from parent (when provided)
  loadingOverride?: boolean;
  // Override disabled state from parent (when provided)
  disabledOverride?: boolean;
  // Previously saved value that should always appear at the top with a marker
  initialValue?: T | null;
  // Marker label text for the initial value
  initialValueMarkerLabel?: string;
  // Custom key name for search parameter. Set to null to omit search parameter.
  searchParamKey?: string | null;
  // Custom key name for limit parameter. Set to null to omit limit parameter.
  limitParamKey?: string | null;
}

/**
 * SearchableAutocomplete component with debounced search and dynamic API query
 *
 * @example
 * // For Point Types
 * <SearchableAutocomplete
 *   useQuery={useGetPointTypesQuery}
 *   getOptionLabel={(option) => option.title}
 *   isOptionEqualToValue={(option, value) => option.id === value.id}
 *   value={selectedPointType}
 *   onChange={setSelectedPointType}
 *   label="نوع امتیاز"
 * />
 */
export default function SearchableAutocomplete<T extends { id: string }>({
  useQuery,
  getOptionLabel,
  isOptionEqualToValue = (option, value) => option.id === value.id,
  // value: valueProp,
  valueId,
  onChange,
  returnIdOnly = false,
  label,
  error = false,
  helperText,
  searchPlaceholder = "جستجو...",
  limit = 100,
  queryParams = {},
  debounceDelay = 500,
  fullWidth = true,
  size = "small",
  noOptionsText = "گزینه‌ای یافت نشد",
  loadingText = "در حال بارگذاری...",
  disabled = false,
  loadingOverride,
  disabledOverride,
  initialValue = null,
  initialValueMarkerLabel = "مقدار ثبت شده",
  searchParamKey = "search",
  limitParamKey = "limit",
}: SearchableAutocompleteProps<T>) {
  const [searchTerm, setSearchTerm] = useState("");
  const debouncedSearch = useDebounce(searchTerm, debounceDelay);


  // If we have valueId but no search term, we might need to load more items to find it
  // So we increase the limit for initial load
  const needsInitialLoad = valueId && !debouncedSearch;

  // Build query parameters
  const queryParamsWithSearch: Record<string, any> = {
    ...queryParams,
  };

  if (searchParamKey) {
    queryParamsWithSearch[searchParamKey] = debouncedSearch || undefined;
  }

  if (limitParamKey) {
    queryParamsWithSearch[limitParamKey] = needsInitialLoad
      ? Math.max(limit, 100)
      : limit; // Load more if we need to find valueId
  }
  // Use the provided query hook
  const {
    data,
    isLoading,
    error: queryError,
  } = useQuery(queryParamsWithSearch);
  const options = data?.data ?? [];

  const autocompleteOptions = (() => {
    if (!initialValue) return options;

    const filteredOptions = options.filter(
      (opt) => !isOptionEqualToValue(opt, initialValue)
    );

    return [initialValue as T, ...filteredOptions];
  })();

  // Determine current value: use valueId if provided, otherwise use value prop
  // Always ensure we return null instead of undefined to keep Autocomplete controlled
  const getCurrentValue = (() => {
    if (valueId !== undefined && valueId !== null) {
      return autocompleteOptions.find((opt) => opt.id === valueId) || null;
    }
    // if (valueProp !== undefined && valueProp !== null) {
    //   if (autocompleteOptions.length > 0) {
    //     return (
    //       autocompleteOptions.find((opt) =>
    //         isOptionEqualToValue(opt, valueProp)
    //       ) || valueProp
    //     );
    //   }
    //   return valueProp;
    // }
    return null; // Always return null, never undefined
  })

  const [_currentValue, _setCurrentValue] = useState<T | null>(getCurrentValue());

  useEffect(() => {
    if (initialValue) {
      _setCurrentValue(initialValue);
      setSearchTerm(getOptionLabel(initialValue));
    }
  }, [initialValue]);

  useEffect(() => {
    const currentValue = getCurrentValue();
    if (currentValue) {
      _setCurrentValue(currentValue);
      setSearchTerm(getOptionLabel(currentValue));
    } else {
      _setCurrentValue(null);
    }
  }, [valueId]);

  // Handle input change for search
  const handleInputChange = (_: unknown, newInputValue: string) => {
    setSearchTerm(newInputValue);
  };
  
  const effectiveLoading = loadingOverride ?? isLoading;
  const effectiveDisabled = disabledOverride ?? disabled ?? effectiveLoading;


  return (
    <Autocomplete
      options={autocompleteOptions}
      getOptionLabel={getOptionLabel}
      isOptionEqualToValue={isOptionEqualToValue}
      value={_currentValue}
      inputValue={searchTerm}
      onChange={(_, newValue) => {
        // Always ensure we pass null instead of undefined
        const valueToPass = newValue || null;
        if (returnIdOnly && valueToPass) {
          // @ts-ignore - We know T has id property
          onChange({ id: valueToPass.id } as T);
        } else {
          onChange(valueToPass);
        }
      }}
      onInputChange={handleInputChange}
      loading={effectiveLoading}
      disabled={effectiveDisabled}
      fullWidth={fullWidth}
      size={size}
      noOptionsText={noOptionsText}
      loadingText={loadingText}
      renderOption={(props, option) => {
        // @ts-ignore - We know T has id property for unique key
        const optionId = option?.id || Math.random().toString();
        const { key, ...restProps } = props;
        return (
          <li key={optionId} {...restProps}>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                width: "100%",
                gap: 1,
              }}
            >
              <span>{getOptionLabel(option)}</span>
              {initialValue && isOptionEqualToValue(option, initialValue) && (
                <Chip
                  label={initialValueMarkerLabel}
                  size="small"
                  color="primary"
                  variant="outlined"
                />
              )}
            </Box>
          </li>
        );
      }}
      renderInput={(params) => (
        <TextField
          {...params}
          label={label}
          variant="outlined"
          error={error || !!queryError}
          helperText={
            helperText || (queryError ? "خطا در بارگذاری داده‌ها" : undefined)
          }
          placeholder={searchPlaceholder}
          InputProps={{
            ...params.InputProps,
            endAdornment: (
              <>
                {effectiveLoading ? (
                  <CircularProgress color="inherit" size={20} />
                ) : null}
                {params.InputProps.endAdornment}
              </>
            ),
          }}
          sx={{
            "& .MuiOutlinedInput-root": {
              borderRadius: 1,
            },
          }}
        />
      )}
    />
  );
}
