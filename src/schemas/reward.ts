import { z } from 'zod';

// Enums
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
export const rewardConfigFieldSchema = z.object({
  type: z.nativeEnum(RewardConfigMetadataField),
  name: z.string().min(1, 'نام فیلد الزامی است'),
  value: z.string().nullable().optional(),
  label: z.string().nullable().optional(),
  isHidden: z.boolean().optional().default(false),
  placeholder: z.string().nullable().optional(),
});

// Schema for Reward Config Metadata
export const rewardConfigMetadataSchema = z.object({
  fields: z.array(rewardConfigFieldSchema).min(0),
});

// Schema for Reward Config
export const rewardConfigSchema = z.object({
  header: z.record(z.string(), z.string()).optional(),
  url: z.string().url('آدرس URL معتبر نیست'),
  method: z.nativeEnum(RewardConfigHttpMethod),
  metadata: rewardConfigMetadataSchema.optional(),
});

// Base info schema (name, description, pointAmount, pointTypeId, categoryId, status)
export const rewardBaseSchema = z.object({
  name: z.string().min(3, 'نام باید حداقل 3 کاراکتر باشد').max(255, 'نام نمی‌تواند بیشتر از 255 کاراکتر باشد'),
  description: z.string().max(1024, 'توضیحات نمی‌تواند بیشتر از 1024 کاراکتر باشد').optional(),
  pointAmount: z.number().int('مقدار امتیاز باید عدد صحیح باشد').min(1, 'مقدار امتیاز باید بیشتر از 0 باشد'),
  pointTypeId: z.string().min(1, 'نوع امتیاز الزامی است'),
  categoryId: z.string().optional().nullable(),
  status: z.nativeEnum(RewardStatus).default(RewardStatus.PENDING),
});

// Combined nested schema: { base..., config: {...} }
export const rewardFormSchema = rewardBaseSchema.extend({
  config: rewardConfigSchema,
});

// Types
export type RewardFormData = z.infer<typeof rewardFormSchema>;
export type RewardBaseFormData = z.infer<typeof rewardBaseSchema>;
export type RewardConfigFormData = z.infer<typeof rewardConfigSchema>;
export type RewardConfigMetadataFormData = z.infer<typeof rewardConfigMetadataSchema>;
export type RewardConfigFieldFormData = z.infer<typeof rewardConfigFieldSchema>;

