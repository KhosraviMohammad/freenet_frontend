import { z } from 'zod';

// Zod schema for create point form validation
export const createPointFormSchema = z.object({
  title: z.string().min(3, 'عنوان باید حداقل 3 کاراکتر باشد').max(255, 'عنوان نمی‌تواند بیشتر از 255 کاراکتر باشد'),
  value: z.number().min(0, 'مقدار نمی‌تواند منفی باشد').optional(),
  pointTypeId: z.string().min(1, 'نوع امتیاز الزامی است'),
  isActive: z.boolean().optional().default(true),
});

export type CreatePointFormData = z.infer<typeof createPointFormSchema>;

