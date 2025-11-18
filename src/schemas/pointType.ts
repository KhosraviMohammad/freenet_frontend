import { z } from 'zod';

// Zod schema for point type form validation
export const pointTypeFormSchema = z.object({
  title: z.string().min(3, 'عنوان باید حداقل 3 کاراکتر باشد').max(255, 'عنوان نمی‌تواند بیشتر از 255 کاراکتر باشد'),
});

export type PointTypeFormData = z.infer<typeof pointTypeFormSchema>;

