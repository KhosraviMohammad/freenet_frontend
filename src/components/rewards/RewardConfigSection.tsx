'use client';

import { Controller, Control, FieldErrors, useFieldArray } from 'react-hook-form';
import {
  TextField,
  Box,
  Typography,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  IconButton,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Button,
} from '@mui/material';
import { Plus, Trash2, ChevronDown } from 'lucide-react';
import { RewardFormData, RewardConfigHttpMethod, RewardConfigMetadataField } from '@/schemas/reward';

interface RewardConfigSectionProps {
  control: Control<RewardFormData>;
  errors: FieldErrors<RewardFormData>;
}

export default function RewardConfigSection({ control, errors }: RewardConfigSectionProps) {
  const { fields, append, remove } = useFieldArray({
    control,
    name: 'config.metadata.fields',
  });

  return (
    <Accordion defaultExpanded>
      <AccordionSummary expandIcon={<ChevronDown />}>
        <Typography variant="subtitle2" fontWeight="bold">
          تنظیمات فراخوانی سرویس خارجی (مثل Postman)
        </Typography>
      </AccordionSummary>
      <AccordionDetails>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <Controller
            name="config.url"
            control={control}
            render={({ field }) => (
              <TextField
                {...field}
                label="URL سرویس"
                variant="outlined"
                fullWidth
                size="small"
                placeholder="https://example.com/api/reward"
                error={!!errors.config?.url}
                helperText={errors.config?.url?.message}
              />
            )}
          />
          
          <Controller
            name="config.method"
            control={control}
            render={({ field }) => (
              <FormControl fullWidth size="small">
                <InputLabel>متد HTTP</InputLabel>
                <Select
                  {...field}
                  label="متد HTTP"
                >
                  {Object.values(RewardConfigHttpMethod).map((method) => (
                    <MenuItem key={method} value={method}>
                      {method}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            )}
          />

          {/* Headers */}
          <Box>
            <Typography variant="body2" fontWeight="medium" sx={{ mb: 1 }}>
              هدرها (Headers)
            </Typography>
            <Controller
              name="config.header"
              control={control}
              render={({ field }) => {
                const headers = field.value || {};
                const headerEntries = Object.entries(headers);
                
                return (
                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                    {headerEntries.map(([key, value], index) => (
                      <Box key={index} sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
                        <TextField
                          label="کلید"
                          value={key}
                          size="small"
                          sx={{ flex: 1 }}
                          onChange={(e) => {
                            const newHeaders = { ...headers };
                            delete newHeaders[key];
                            newHeaders[e.target.value] = value;
                            field.onChange(newHeaders);
                          }}
                        />
                        <TextField
                          label="مقدار"
                          value={value}
                          size="small"
                          sx={{ flex: 1 }}
                          onChange={(e) => {
                            field.onChange({ ...headers, [key]: e.target.value });
                          }}
                        />
                        <IconButton
                          size="small"
                          onClick={() => {
                            const newHeaders = { ...headers };
                            delete newHeaders[key];
                            field.onChange(newHeaders);
                          }}
                        >
                          <Trash2 size={16} />
                        </IconButton>
                      </Box>
                    ))}
                    <Button
                      type="button"
                      variant="outlined"
                      size="small"
                      startIcon={<Plus size={16} />}
                      onClick={() => {
                        const newKey = `header_${Date.now()}`;
                        field.onChange({ ...headers, [newKey]: '' });
                      }}
                    >
                      افزودن هدر
                    </Button>
                  </Box>
                );
              }}
            />
          </Box>

          {/* Metadata Fields */}
          <Box>
            <Typography variant="body2" fontWeight="medium" sx={{ mb: 1 }}>
              فیلدهای متادیتا (برای ساخت بدنه درخواست)
            </Typography>
            {fields.map((field, index) => (
              <Box key={field.id} sx={{ display: 'flex', flexDirection: 'column', gap: 1, p: 2, border: 1, borderColor: 'divider', borderRadius: 1, mb: 1 }}>
                <Box sx={{ display: 'flex', gap: 1, alignItems: 'center', mb: 1 }}>
                  <Typography variant="body2" fontWeight="medium">
                    فیلد {index + 1}
                  </Typography>
                  <IconButton
                    size="small"
                    onClick={() => remove(index)}
                    sx={{ ml: 'auto' }}
                  >
                    <Trash2 size={16} />
                  </IconButton>
                </Box>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                  <Controller
                    name={`config.metadata.fields.${index}.type`}
                    control={control}
                    render={({ field: fieldControl }) => (
                      <FormControl fullWidth size="small">
                        <InputLabel>نوع فیلد</InputLabel>
                        <Select
                          {...fieldControl}
                          label="نوع فیلد"
                        >
                          <MenuItem value={RewardConfigMetadataField.TEXT}>متن</MenuItem>
                          <MenuItem value={RewardConfigMetadataField.NUMBER}>عدد</MenuItem>
                        </Select>
                      </FormControl>
                    )}
                  />
                  <Controller
                    name={`config.metadata.fields.${index}.name`}
                    control={control}
                    render={({ field: fieldControl }) => (
                      <TextField
                        {...fieldControl}
                        label="نام فیلد"
                        variant="outlined"
                        fullWidth
                        size="small"
                        error={!!errors.config?.metadata?.fields?.[index]?.name}
                        helperText={errors.config?.metadata?.fields?.[index]?.name?.message}
                      />
                    )}
                  />
                  <Controller
                    name={`config.metadata.fields.${index}.value`}
                    control={control}
                    render={({ field: fieldControl }) => (
                      <TextField
                        {...fieldControl}
                        label="مقدار پیش‌فرض (اختیاری)"
                        variant="outlined"
                        fullWidth
                        size="small"
                        value={fieldControl.value || ''}
                      />
                    )}
                  />
                  <Controller
                    name={`config.metadata.fields.${index}.label`}
                    control={control}
                    render={({ field: fieldControl }) => (
                      <TextField
                        {...fieldControl}
                        label="برچسب نمایشی (اختیاری)"
                        variant="outlined"
                        fullWidth
                        size="small"
                        value={fieldControl.value || ''}
                      />
                    )}
                  />
                  <Controller
                    name={`config.metadata.fields.${index}.placeholder`}
                    control={control}
                    render={({ field: fieldControl }) => (
                      <TextField
                        {...fieldControl}
                        label="Placeholder (اختیاری)"
                        variant="outlined"
                        fullWidth
                        size="small"
                        value={fieldControl.value || ''}
                      />
                    )}
                  />
                  <Controller
                    name={`config.metadata.fields.${index}.isHidden`}
                    control={control}
                    render={({ field: fieldControl }) => (
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <input
                          type="checkbox"
                          checked={fieldControl.value || false}
                          onChange={(e) => fieldControl.onChange(e.target.checked)}
                        />
                        <Typography variant="body2">فیلد مخفی</Typography>
                      </Box>
                    )}
                  />
                </Box>
              </Box>
            ))}
            <Button
              type="button"
              variant="outlined"
              size="small"
              startIcon={<Plus size={16} />}
              onClick={() => append({
                type: RewardConfigMetadataField.TEXT,
                name: '',
                value: null,
                label: null,
                isHidden: false,
                placeholder: null,
              })}
            >
              افزودن فیلد متادیتا
            </Button>
          </Box>
        </Box>
      </AccordionDetails>
    </Accordion>
  );
}

