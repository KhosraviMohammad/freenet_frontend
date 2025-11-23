import { z } from 'zod';

// Base schema for campaign form
export const campaignFormSchema = z.object({
  title: z.string().min(3, 'عنوان باید حداقل 3 کاراکتر باشد').max(255, 'عنوان نمی‌تواند بیشتر از 255 کاراکتر باشد'),
  description: z.string().max(1000, 'توضیحات نمی‌تواند بیشتر از 1000 کاراکتر باشد').optional(),
  startAtDate: z.string().min(1, 'تاریخ شروع الزامی است'),
  endAtDate: z.string().min(1, 'تاریخ پایان الزامی است'),
  groupId: z.string().optional(),
  suplayerId: z.string().min(1, 'شناسه ساپلایر الزامی است'),
  missionIds: z.array(z.string()).optional(),
}).refine((data) => {
  // Validate that endAtDate is after startAtDate
  if (data.startAtDate && data.endAtDate) {
    const startDate = new Date(data.startAtDate);
    const endDate = new Date(data.endAtDate);
    return endDate > startDate;
  }
  return true;
}, {
  message: 'تاریخ پایان باید بعد از تاریخ شروع باشد',
  path: ['endAtDate'],
});

export type CampaignFormData = z.infer<typeof campaignFormSchema>;

const campaignFormInitialValues: CampaignFormData = {
  title: '',
  description: '',
  startAtDate: '',
  endAtDate: '',
  groupId: '',
  suplayerId: '',
  missionIds: [],
};

export const getCampaignFormDefaultValues = (): CampaignFormData => ({
  ...campaignFormInitialValues,
});

export const campaignFormDefaultValues = getCampaignFormDefaultValues();

