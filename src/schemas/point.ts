import { z } from 'zod';

// Zod schema for point form validation
export const pointFormSchema = z.object({
  title: z.string().min(3, 'عنوان باید حداقل 3 کاراکتر باشد').max(255, 'عنوان نمی‌تواند بیشتر از 255 کاراکتر باشد'),
  value: z.number().min(0, 'مقدار نمی‌تواند منفی باشد'),
  pointTypeId: z.string().min(1, 'نوع امتیاز الزامی است'),
  isActive: z.boolean(),
});

export type PointFormData = z.infer<typeof pointFormSchema>;

