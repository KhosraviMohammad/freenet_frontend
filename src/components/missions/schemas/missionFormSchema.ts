import { z } from 'zod';

// Base schema with all fields (for form type)
export const baseMissionFormSchema = z.object({
  title: z.string().min(3, 'عنوان باید حداقل 3 کاراکتر باشد').max(255, 'عنوان نمی‌تواند بیشتر از 255 کاراکتر باشد'),
  description: z.string().max(1024, 'توضیحات نمی‌تواند بیشتر از 1024 کاراکتر باشد').optional(),
  targetDescription: z.string().max(1024, 'توضیحات هدف نمی‌تواند بیشتر از 1024 کاراکتر باشد').optional(),
  typeId: z.string().min(1, 'نوع ماموریت الزامی است'),
  missionTargetTypeId: z.string().optional(),
  pointId: z.string().optional(),
  suplayerId: z.string().optional(),
  view: z.number().min(1, 'تعداد بازدید باید بیشتر از 0 باشد').optional(),
  isDefault: z.boolean().optional(),
  isRepetition: z.boolean().optional(),
  isScheduling: z.boolean().optional(),
  startTime: z.string().optional(),
  endTime: z.string().optional(),
  isConditionable: z.boolean().optional(),
  missionContextConditionId: z.string().optional(),
  missionOperationId: z.string().optional(),
  missionConditionValue: z.number().optional(),
  isMarketingSelection: z.boolean().optional(),
  userGroupIds: z.array(z.string()).optional(),
  media: z.object({
    name: z.string(),
    source: z.string(),
    metaType: z.string(),
  }).optional(),
});

// Schema for Step 0: Basic Info
export const basicInfoStepSchema = baseMissionFormSchema.pick({
  title: true,
  description: true,
  targetDescription: true,
  typeId: true,
  missionTargetTypeId: true,
  pointId: true,
  suplayerId: true,
  view: true,
});

// Schema for Step 1: Config
export const configStepSchema = baseMissionFormSchema.pick({
  isDefault: true,
  isRepetition: true,
  isScheduling: true,
  startTime: true,
  endTime: true,
  isConditionable: true,
  missionContextConditionId: true,
  missionOperationId: true,
  missionConditionValue: true,
  isMarketingSelection: true,
  userGroupIds: true,
}).refine((data) => {
  // If scheduling is enabled, both startTime and endTime should be provided
  if (data.isScheduling) {
    if (!data.startTime || !data.endTime) {
      return false;
    }
    // Validate that endTime is after startTime
    if (data.startTime && data.endTime) {
      const start = new Date(data.startTime);
      const end = new Date(data.endTime);
      return end > start;
    }
  }
  return true;
}, {
  message: 'زمان پایان باید بعد از زمان شروع باشد',
  path: ['endTime'],
}).refine((data) => {
  // If conditionable is enabled, required fields should be provided
  if (data.isConditionable) {
    return !!data.missionContextConditionId && !!data.missionOperationId && data.missionConditionValue !== undefined;
  }
  return true;
}, {
  message: 'فیلدهای شرطی الزامی هستند',
  path: ['missionContextConditionId'],
}).refine((data) => {
  // If marketing selection is enabled, at least one group should be selected
  if (data.isMarketingSelection) {
    return !!data.userGroupIds && data.userGroupIds.length > 0;
  }
  return true;
}, {
  message: 'حداقل یک گروه کاربری باید انتخاب شود',
  path: ['userGroupIds'],
});

// Schema for Step 2: Media
export const mediaStepSchema = baseMissionFormSchema.pick({
  media: true,
});

// Full schema for final submission (includes all validations)
export const createMissionFormSchema = baseMissionFormSchema.refine((data) => {
  // If scheduling is enabled, both startTime and endTime should be provided
  if (data.isScheduling) {
    if (!data.startTime || !data.endTime) {
      return false;
    }
    // Validate that endTime is after startTime
    if (data.startTime && data.endTime) {
      const start = new Date(data.startTime);
      const end = new Date(data.endTime);
      return end > start;
    }
  }
  return true;
}, {
  message: 'زمان پایان باید بعد از زمان شروع باشد',
  path: ['endTime'],
}).refine((data) => {
  // If conditionable is enabled, required fields should be provided
  if (data.isConditionable) {
    return !!data.missionContextConditionId && !!data.missionOperationId && data.missionConditionValue !== undefined;
  }
  return true;
}, {
  message: 'فیلدهای شرطی الزامی هستند',
  path: ['missionContextConditionId'],
});

export type CreateMissionFormData = z.infer<typeof createMissionFormSchema>;

const missionFormInitialValues: CreateMissionFormData = {
  title: '',
  description: '',
  targetDescription: '',
  typeId: '',
  missionTargetTypeId: '',
  pointId: '',
  suplayerId: '',
  view: 1,
  isDefault: true,
  isRepetition: false,
  isScheduling: false,
  startTime: '',
  endTime: '',
  isConditionable: false,
  missionContextConditionId: '',
  missionOperationId: '',
  missionConditionValue: 0,
  isMarketingSelection: false,
  userGroupIds: [],
  media: undefined,
};

export const getMissionFormDefaultValues = (): CreateMissionFormData => ({
  ...missionFormInitialValues,
});

export const missionFormDefaultValues = getMissionFormDefaultValues();

