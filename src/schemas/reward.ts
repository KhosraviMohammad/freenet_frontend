import { z } from 'zod';

export enum RewardStatus {
  PENDING = 'PENDING',
  ACTIVE = 'ACTIVE',
}

export enum RewardConfigHttpMethod {
  GET = 'GET',
  POST = 'POST',
  PUT = 'PUT',
  PATCH = 'PATCH',
  DELETE = 'DELETE',
  HEAD = 'HEAD',
  OPTIONS = 'OPTIONS',
}

export enum RewardConfigMetadataField {
  TEXT = 'TEXT',
  NUMBER = 'NUMBER',
}

// Schema for Reward Config Field
const rewardConfigFieldSchema = z.object({
  type: z.nativeEnum(RewardConfigMetadataField),
  name: z.string().min(1, 'نام فیلد الزامی است'),
  value: z.string().nullable().optional(),
  label: z.string().nullable().optional(),
  isHidden: z.boolean().optional().default(false),
  placeholder: z.string().nullable().optional(),
});

// Schema for Reward Config Metadata
const rewardConfigMetadataSchema = z.object({
  fields: z.array(rewardConfigFieldSchema).min(0),
});

// Schema for Reward Config
const rewardConfigSchema = z.object({
  header: z.record(z.string(), z.string()).optional(),
  url: z.string().url('آدرس URL معتبر نیست'),
  method: z.nativeEnum(RewardConfigHttpMethod),
  metadata: rewardConfigMetadataSchema.optional(),
});

// Schema for Reward Form
export const rewardFormSchema = z.object({
  name: z.string().min(3, 'نام باید حداقل 3 کاراکتر باشد').max(255, 'نام نمی‌تواند بیشتر از 255 کاراکتر باشد'),
  description: z.string().max(1024, 'توضیحات نمی‌تواند بیشتر از 1024 کاراکتر باشد').optional(),
  pointAmount: z.number().int('مقدار امتیاز باید عدد صحیح باشد').positive('مقدار امتیاز باید مثبت باشد'),
  pointTypeId: z.string().min(1, 'نوع امتیاز الزامی است'),
  status: z.nativeEnum(RewardStatus).default(RewardStatus.PENDING),
  config: rewardConfigSchema,
});

export type RewardFormData = z.infer<typeof rewardFormSchema>;
export type RewardConfigFormData = z.infer<typeof rewardConfigSchema>;
export type RewardConfigMetadataFormData = z.infer<typeof rewardConfigMetadataSchema>;
export type RewardConfigFieldFormData = z.infer<typeof rewardConfigFieldSchema>;

