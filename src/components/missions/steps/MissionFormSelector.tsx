'use client';

import { Controller, Control } from 'react-hook-form';
import {
  Paper,
  Typography,
  Button,
  CircularProgress,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from '@mui/material';
import { ExternalLink } from 'lucide-react';
import { Form } from '@/interfaces/form';
import { 
  useGetMissionConfigsQuery,
  useGetMissionTypeConfigQuery,
} from '@/store/api/missions';
import { useGetFormsQuery } from '@/store/api/formBuilder';
import { toast } from 'sonner';

import type { CreateMissionFormData } from '../schemas/missionFormSchema';

interface MissionFormSelectorProps {
  control: Control<CreateMissionFormData>;
  selectedTypeId?: string | null;
}

export default function MissionFormSelector({
  control,
  selectedTypeId,
}: MissionFormSelectorProps) {
  const { data: missionConfigs } = useGetMissionConfigsQuery();
  const { data: selectedTypeConfig } = useGetMissionTypeConfigQuery(selectedTypeId || '', {
    skip: !selectedTypeId,
  });

  const isFormType = () => {
    if (!selectedTypeId || !missionConfigs) return false;
    const selectedType = missionConfigs.missionTypes.find(t => t.id === selectedTypeId);
    return selectedType?.name.toLowerCase() === 'فرم' || selectedType?.name.toLowerCase() === 'form';
  };

  const { data: formsResponse, isLoading: loadingForms } = useGetFormsQuery(
    { limit: 100 },
    {
      skip: !selectedTypeId || !isFormType(),
    }
  );
  
  const forms: Form[] = Array.isArray(formsResponse) 
    ? formsResponse 
    : ((formsResponse as unknown as { data?: Form[]; results?: Form[] })?.data || (formsResponse as unknown as { data?: Form[]; results?: Form[] })?.results || []) as Form[];

  const isFormTypeWithLink = () => {
    if (!selectedTypeId || !missionConfigs) return false;
    const selectedType = missionConfigs.missionTypes.find(t => t.id === selectedTypeId);
    if (!selectedType) return false;
    const isForm = selectedType?.name.toLowerCase() === 'فرم' || selectedType?.name.toLowerCase() === 'form';
    const contentType = selectedType?.contentType || selectedTypeConfig?.missionType?.contentType;
    return isForm && contentType === 'link';
  };

  const handleCreateForm = () => {
    const token = typeof window !== 'undefined' 
      ? (localStorage.getItem('access_token') || sessionStorage.getItem('access_token'))
      : null;
    if (!token) {
      toast.error('لطفا ابتدا وارد سیستم شوید');
      return;
    }
    const formBuilderUrl = `https://freenetstaging.lotustel.ir/form-builder/auth/handoff?token=${token}`;
    window.open(formBuilderUrl, '_blank');
  };

  if (!isFormType()) {
    return null;
  }

  return (
    <Paper sx={{ p: 2, bgcolor: 'error.50', border: 1, borderColor: 'error.200' }}>
      <Typography variant="subtitle2" fontWeight="bold" color="error.dark" sx={{ mb: 1 }}>
        انتخاب فرم
      </Typography>
      <Typography variant="caption" color="error.main" sx={{ mb: 2, display: 'block' }}>
        می‌توانید از فرم‌های موجود انتخاب کنید یا فرم جدید ایجاد کنید
      </Typography>
      
      {loadingForms ? (
        <CircularProgress size={20} />
      ) : (
        <Controller
          name="media"
          control={control}
          render={({ field }) => (
            <FormControl fullWidth size="small">
              <InputLabel>فرم موجود</InputLabel>
              <Select
                value={field.value?.source || ''}
                label="فرم موجود"
                onChange={(e) => {
                  const selectedForm = forms.find(f => f.id === e.target.value);
                  field.onChange({
                    name: selectedForm?.title || '',
                    source: e.target.value,
                    metaType: 'form',
                  });
                }}
              >
                {forms.map((form) => (
                  <MenuItem key={form.id} value={form.id}>
                    {form.title} {form.description && `- ${form.description}`}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          )}
        />
      )}

      {isFormTypeWithLink() && (
        <Button
          variant="contained"
          onClick={handleCreateForm}
          startIcon={<ExternalLink size={18} />}
          sx={{
            mt: 2,
            bgcolor: '#800020',
            '&:hover': {
              bgcolor: '#600010',
            },
          }}
        >
          ایجاد فرم جدید
        </Button>
      )}
    </Paper>
  );
}

