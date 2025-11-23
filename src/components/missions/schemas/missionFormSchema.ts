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
});

// Schema for Step 1: Config
export const configStepSchema = baseMissionFormSchema.pick({
  isDefault: true,
  view: true,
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
  // If scheduling is enabled, startTime is required
  if (data.isScheduling && !data.startTime) {
    return false;
  }
  return true;
}, {
  message: 'زمان شروع الزامی است',
  path: ['startTime'],
}).refine((data) => {
  // If scheduling is enabled, endTime is required
  if (data.isScheduling && !data.endTime) {
    return false;
  }
  return true;
}, {
  message: 'زمان پایان الزامی است',
  path: ['endTime'],
}).refine((data) => {
  // If scheduling is enabled, validate that endTime is after startTime
  if (data.isScheduling && data.startTime && data.endTime) {
    // Parse time format HH:mm to minutes for comparison
    try {
      const [startHours, startMinutes] = data.startTime.split(':').map(Number);
      const [endHours, endMinutes] = data.endTime.split(':').map(Number);
      
      const startTimeValue = startHours * 60 + startMinutes;
      const endTimeValue = endHours * 60 + endMinutes;
      
      return endTimeValue > startTimeValue;
    } catch {
      return false;
    }
  }
  return true;
}, {
  message: 'زمان پایان باید بعد از زمان شروع باشد',
  path: ['endTime'],
}).refine((data) => {
  // If conditionable is enabled, missionContextConditionId is required
  if (data.isConditionable && !data.missionContextConditionId) {
    return false;
  }
  return true;
}, {
  message: 'شناسه شرط متن ماموریت الزامی است',
  path: ['missionContextConditionId'],
}).refine((data) => {
  // If conditionable is enabled, missionOperationId is required
  if (data.isConditionable && !data.missionOperationId) {
    return false;
  }
  return true;
}, {
  message: 'شناسه عملیات شرطی الزامی است',
  path: ['missionOperationId'],
}).refine((data) => {
  // If conditionable is enabled, missionConditionValue is required
  if (data.isConditionable && data.missionConditionValue === undefined) {
    return false;
  }
  return true;
}, {
  message: 'مقدار شرطی الزامی است',
  path: ['missionConditionValue'],
}).refine((data) => {
  // If conditionable is enabled, missionConditionValue must be greater than 0
  if (data.isConditionable && data.missionConditionValue !== undefined && data.missionConditionValue <= 0) {
    return false;
  }
  return true;
}, {
  message: 'مقدار شرطی باید بزرگتر از 0 باشد',
  path: ['missionConditionValue'],
}).refine((data) => {
  // If marketing selection is enabled, at least one group should be selected
  if (data.isMarketingSelection && (!data.userGroupIds || data.userGroupIds.length === 0)) {
    return false;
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
  // If scheduling is enabled, startTime is required
  if (data.isScheduling && !data.startTime) {
    return false;
  }
  return true;
}, {
  message: 'زمان شروع الزامی است',
  path: ['startTime'],
}).refine((data) => {
  // If scheduling is enabled, endTime is required
  if (data.isScheduling && !data.endTime) {
    return false;
  }
  return true;
}, {
  message: 'زمان پایان الزامی است',
  path: ['endTime'],
}).refine((data) => {
  // If scheduling is enabled, validate that endTime is after startTime
  if (data.isScheduling && data.startTime && data.endTime) {
    // Parse time format HH:mm to minutes for comparison
    try {
      const [startHours, startMinutes] = data.startTime.split(':').map(Number);
      const [endHours, endMinutes] = data.endTime.split(':').map(Number);
      
      const startTimeValue = startHours * 60 + startMinutes;
      const endTimeValue = endHours * 60 + endMinutes;
      
      return endTimeValue > startTimeValue;
    } catch {
      return false;
    }
  }
  return true;
}, {
  message: 'زمان پایان باید بعد از زمان شروع باشد',
  path: ['endTime'],
}).refine((data) => {
  // If conditionable is enabled, missionContextConditionId is required
  if (data.isConditionable && !data.missionContextConditionId) {
    return false;
  }
  return true;
}, {
  message: 'شناسه شرط متن ماموریت الزامی است',
  path: ['missionContextConditionId'],
}).refine((data) => {
  // If conditionable is enabled, missionOperationId is required
  if (data.isConditionable && !data.missionOperationId) {
    return false;
  }
  return true;
}, {
  message: 'شناسه عملیات شرطی الزامی است',
  path: ['missionOperationId'],
}).refine((data) => {
  // If conditionable is enabled, missionConditionValue is required
  if (data.isConditionable && data.missionConditionValue === undefined) {
    return false;
  }
  return true;
}, {
  message: 'مقدار شرطی الزامی است',
  path: ['missionConditionValue'],
}).refine((data) => {
  // If conditionable is enabled, missionConditionValue must be greater than 0
  if (data.isConditionable && data.missionConditionValue !== undefined && data.missionConditionValue <= 0) {
    return false;
  }
  return true;
}, {
  message: 'مقدار شرطی باید بزرگتر از 0 باشد',
  path: ['missionConditionValue'],
}).refine((data) => {
  // If marketing selection is enabled, at least one group should be selected
  if (data.isMarketingSelection && (!data.userGroupIds || data.userGroupIds.length === 0)) {
    return false;
  }
  return true;
}, {
  message: 'حداقل یک گروه کاربری باید انتخاب شود',
  path: ['userGroupIds'],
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

