"use client";

import { useMemo } from "react";
import SearchableAutocomplete from "./SearchableAutocomplete";
import { MyFile } from "@/interfaces/file";
import { useGetMyFilesQuery } from "@/store/api/media";
import { fileService } from "@/services/files";

interface FileAutocompleteProps {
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
  initialValue?: MyFile | null;
}

/**
 * FileAutocomplete component - A specialized autocomplete for selecting files
 * Searches files by fileName and originalName
 * 
 * @example
 * <FileAutocomplete
 *   valueId={selectedFileId}
 *   onChange={(id) => setSelectedFileId(id)}
 *   label="فایل"
 * />
 */
export default function FileAutocomplete({
  valueId,
  onChange,
  error = false,
  helperText,
  disabled = false,
  label = "فایل",
  searchPlaceholder = "جستجوی فایل...",
  noOptionsText = "فایلی یافت نشد",
  loadingText = "در حال بارگذاری...",
  limit = 25,
  fullWidth = true,
  initialId,
  initialValue,
}: FileAutocompleteProps) {
  // Fetch files data
  const { data: filesData, isLoading: isLoadingFiles } = useGetMyFilesQuery();

  // Extract files from response
  const files: MyFile[] = useMemo(() => {
    if (!filesData?.files) return [];
    return filesData.files;
  }, [filesData?.files]);

  // Find the file by initialId if provided
  const fileDetail = useMemo(() => {
    if (!initialId) return null;
    return files.find((f) => f.id === initialId) || null;
  }, [initialId, files]);

  // Determine the initial value to use
  const resolvedInitialValue = initialValue || fileDetail || null;
  const isLoadingInitial = initialId ? isLoadingFiles : false;

  // Custom query hook that wraps useGetMyFilesQuery and uses search
  const useFileQuery = (params: {
    search?: string;
    limit?: number;
    [key: string]: any;
  }) => {
    const filteredFiles = params.search
      ? files.filter(
          (f) =>
            f.originalName?.toLowerCase().includes(params.search!.toLowerCase()) ||
            f.fileName.toLowerCase().includes(params.search!.toLowerCase())
        )
      : files;

    const result = {
      data: {
        data: filteredFiles.slice(0, params.limit || limit || 25),
      },
      isLoading: isLoadingFiles,
    };

    return result;
  };

  return (
    <SearchableAutocomplete<MyFile>
      useQuery={useFileQuery}
      getOptionLabel={(option) => {
        const size = fileService.formatFileSize(option.size);
        return `${option.originalName || option.fileName} (${size})`;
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
