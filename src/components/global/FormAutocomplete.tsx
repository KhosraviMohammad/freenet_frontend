"use client";

import { useMemo } from "react";
import SearchableAutocomplete from "./SearchableAutocomplete";
import { Form } from "@/interfaces/form";
import { useGetFormsQuery, useGetFormDetailQuery } from "@/store/api/formBuilder";

interface FormAutocompleteProps {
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
  initialValue?: Form | null;
  queryParams?: Record<string, any>;
}

/**
 * FormAutocomplete component - A specialized autocomplete for selecting forms
 * Searches forms by title
 * 
 * @example
 * <FormAutocomplete
 *   valueId={selectedFormId}
 *   onChange={(id) => setSelectedFormId(id)}
 *   label="فرم"
 * />
 */
export default function FormAutocomplete({
  valueId,
  onChange,
  error = false,
  helperText,
  disabled = false,
  label = "فرم",
  searchPlaceholder = "جستجوی فرم...",
  noOptionsText = "فرمی یافت نشد",
  loadingText = "در حال بارگذاری...",
  limit = 25,
  fullWidth = true,
  initialId,
  initialValue,
  queryParams,
}: FormAutocompleteProps) {
  // Fetch form detail if initialId is provided
  console.log('initialId', initialId)
  const { data: formDetailData } = useGetFormDetailQuery(initialId || '', {
    skip: !initialId,
  });

  // If initialId is provided, fetch that specific form
  const { data: formsData, isLoading: isLoadingForms } = useGetFormsQuery(
    initialId 
      ? { limit: 100, ...queryParams }
      : { limit: limit || 100, ...queryParams },
    {
      skip: false,
    }
  );

  // Extract forms from response (handle different response formats)
  const forms: Form[] = useMemo(() => {
    if (!formsData) return [];
    if (Array.isArray(formsData)) return formsData;
    return (formsData as unknown as { data?: Form[] })?.data || [];
  }, [formsData]);

  // Find the form by initialId if provided
  const formDetail = useMemo(() => {
    if (!initialId) return null;
    return forms.find(f => f.id === initialId) || null;
  }, [initialId, forms]);

  // Determine the initial value to use
  const resolvedInitialValue = initialValue || formDetail || null;
  const isLoadingInitial = initialId ? isLoadingForms : false;

  // Custom query hook that wraps useGetFormsQuery and uses title for search
  const useFormQuery = (params: { search?: string; limit?: number; [key: string]: any }) => {
    const mergedQueryParams = {
      ...(params.search ? { title: params.search } : {}),
      limit: params.limit || limit || 100,
      ...(queryParams || {}),
    };
    const result = useGetFormsQuery(mergedQueryParams);
    
    // Transform response to match SearchableAutocomplete expected format
    const transformedData = Array.isArray(result.data) 
      ? result.data 
      : ((result.data as unknown as { data?: Form[] })?.data || []);
    
    return {
      ...result,
      data: {
        data: transformedData,
      },
    };
  };

  return (
    <SearchableAutocomplete<Form>
      useQuery={useFormQuery}
      getOptionLabel={(option) => {
        const label = option.title || '';
        return option.description ? `${label} - ${option.description}` : label;
      }}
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
    />
  );
}

