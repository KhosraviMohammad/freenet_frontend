'use client';

import { TextField } from '@mui/material';
import { Search } from '@mui/icons-material';

interface SearchInputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  fullWidth?: boolean;
}

export default function SearchInput({
  value,
  onChange,
  placeholder = 'جستجو...',
  fullWidth = true,
}: SearchInputProps) {
  return (
    <></>
  );
}

