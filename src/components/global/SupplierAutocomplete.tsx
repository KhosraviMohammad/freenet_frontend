"use client";

import SearchableAutocomplete from "./SearchableAutocomplete";
import { AdminProvider } from "@/interfaces/provider";
import { useGetAdminProvidersQuery } from "@/store/api/userManagement";

interface SupplierAutocompleteProps {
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
}

/**
 * SupplierAutocomplete component - A specialized autocomplete for selecting suppliers
 * 
 * @example
 * <SupplierAutocomplete
 *   valueId={selectedSupplierId}
 *   onChange={(id) => setSelectedSupplierId(id)}
 *   label="شناسه ساپلایر"
 * />
 */
export default function SupplierAutocomplete({
  valueId,
  onChange,
  error = false,
  helperText,
  disabled = false,
  label = "شناسه ساپلایر",
  searchPlaceholder = "جستجوی ساپلایر...",
  noOptionsText = "ساپلایری یافت نشد",
  loadingText = "در حال بارگذاری...",
  limit = 25,
  fullWidth = true,
}: SupplierAutocompleteProps) {
  return (
    <SearchableAutocomplete<AdminProvider>
      useQuery={useGetAdminProvidersQuery}
      getOptionLabel={(option) =>
        `${option.company_name} - ${option.user.name} ${option.user.family}`
      }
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
    />
  );
}

