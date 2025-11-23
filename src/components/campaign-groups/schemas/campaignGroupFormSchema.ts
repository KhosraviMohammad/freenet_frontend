import { z } from 'zod';

// Base schema for campaign group form
export const campaignGroupFormSchema = z.object({
  title: z.string().min(3, 'عنوان باید حداقل 3 کاراکتر باشد').max(255, 'عنوان نمی‌تواند بیشتر از 255 کاراکتر باشد'),
  description: z.string().max(1000, 'توضیحات نمی‌تواند بیشتر از 1000 کاراکتر باشد'),
});

export type CampaignGroupFormData = z.infer<typeof campaignGroupFormSchema>;

const campaignGroupFormInitialValues: CampaignGroupFormData = {
  title: '',
  description: '',
};

export const getCampaignGroupFormDefaultValues = (): CampaignGroupFormData => ({
  ...campaignGroupFormInitialValues,
});

export const campaignGroupFormDefaultValues = getCampaignGroupFormDefaultValues();

