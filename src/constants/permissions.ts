import { PermissionName } from '@/interfaces/permission';

/**
 * Permission constants for type-safe permission checking
 */
export const PERMISSIONS = {
  // User Management
  USER_MANAGEMENT: {
    VIEW_ALL_USERS: 'view_all_users' as PermissionName,
    UPDATE_USER_STATUS: 'update_user_status' as PermissionName,
    CREATE_USER: 'create_user' as PermissionName,
    UPDATE_USER: 'update_user' as PermissionName,
    ASSIGN_ROLE: 'assign_role' as PermissionName,
    IMPERSONATE_USER: 'impersonate_user' as PermissionName,
  },

  // Provider Management
  PROVIDER_MANAGEMENT: {
    VIEW_PROVIDERS: 'view_providers' as PermissionName,
    UPDATE_PROVIDER_VERIFICATION: 'update_provider_verification' as PermissionName,
  },

  // Group Management
  GROUP_MANAGEMENT: {
    CREATE_GROUP: 'create_group' as PermissionName,
    VIEW_GROUPS: 'view_groups' as PermissionName,
    UPDATE_GROUP: 'update_group' as PermissionName,
    DELETE_GROUP: 'delete_group' as PermissionName,
    MANAGE_GROUP_MEMBERS: 'manage_group_members' as PermissionName,
  },

  // Permission Management
  PERMISSION_MANAGEMENT: {
    CREATE_PERMISSION: 'create_permission' as PermissionName,
    GET_PERMISSION_LIST: 'get_permission_list' as PermissionName,
    UPDATE_PERMISSION: 'update_permission' as PermissionName,
    DELETE_PERMISSION: 'delete_permission' as PermissionName,
  },

  // Role Management
  ROLE_MANAGEMENT: {
    CREATE_ROLE: 'create_role' as PermissionName,
    GET_ROLE_LIST: 'get_role_list' as PermissionName,
    UPDATE_ROLE: 'update_role' as PermissionName,
    DELETE_ROLE: 'delete_role' as PermissionName,
    ASSIGN_ROLE_PERMISSION: 'assign_role_permission' as PermissionName,
  },

  // Mission Management
  MISSION_MANAGEMENT: {
    CREATE_MISSION: 'create_mission' as PermissionName,
    UPDATE_MISSION: 'update_mission' as PermissionName,
    DELETE_MISSION: 'delete_mission' as PermissionName,
    UPDATE_MISSION_STATUS: 'update_mission_status' as PermissionName,
    GET_CONDITIONAL_CONFIG: 'get_conditional_config' as PermissionName,
    GET_MISSION_CONFIG: 'get_mission_config' as PermissionName,
    CALC_PRICE: 'calc_price' as PermissionName,
    GET_MISSIONS: 'get_missions' as PermissionName,
    GET_MISSION_BY_ID: 'get_mission_by_id' as PermissionName,
  },

  // Campaign Management
  CAMPAIGN_MANAGEMENT: {
    CREATE_CAMPAIGN: 'create_campaign' as PermissionName,
    GET_CAMPAIGNS: 'get_campaigns' as PermissionName,
    GET_CAMPAIGN_BY_ID: 'get_campaign_by_id' as PermissionName,
    UPDATE_CAMPAIGN: 'update_campaign' as PermissionName,
    DELETE_CAMPAIGN: 'delete_campaign' as PermissionName,
  },
} as const;

/**
 * Permission descriptions (Persian)
 */
export const PERMISSION_DESCRIPTIONS: Record<PermissionName, string> = {
  // User Management
  view_all_users: 'مشاهده لیست تمام کاربران با قابلیت فیلتر',
  update_user_status: 'تغییر وضعیت یک کاربر (فعال، معلق، غیرفعال)',
  create_user: 'اجازه ساخت کاربر سیستمی بدون نیاز به تایید شماره تماس و otp',
  update_user: 'اجازه ویرایش مشخصات کاربران اپلیکیشن',
  assign_role: 'اجازه اختصاص دادن نقش به یک کاربر سیستم را فراهم می‌کند',
  impersonate_user: 'اجازه می‌دهد تا یک مدیر بدون داشتن اطلاعات ورود، به‌عنوان کاربر دیگری وارد شود',

  // Provider Management
  view_providers: 'مشاهده لیست تمام تامین‌کنندگان با قابلیت فیلتر',
  update_provider_verification: 'تغییر وضعیت تایید یک تامین‌کننده (تایید، رد)',

  // Group Management
  create_group: 'اجازه ساخت یک گروه کاربری جدید',
  view_groups: 'اجازه مشاهده لیست تمام گروه‌ها',
  update_group: 'اجازه ویرایش نام و توضیحات یک گروه',
  delete_group: 'اجازه حذف یک گروه کاربری',
  manage_group_members: 'اجازه افزودن یا حذف کاربران از یک گروه',

  // Permission Management
  create_permission: 'اجازه ایجاد مجوز جدید',
  get_permission_list: 'دریافت لیست مجوز ها',
  update_permission: 'بروزرسانی مجوز',
  delete_permission: 'حذف مجوز',

  // Role Management
  create_role: 'اجازه ساخت یک نقش جدید',
  get_role_list: 'دریافت لیست نقش ها',
  update_role: 'اجازه بروزرسانی یک نقش',
  delete_role: 'اجازه حذف یک نقش',
  assign_role_permission: 'اجازه اختصاص مجوز جدید به یک رول',

  // Mission Management
  create_mission: 'ساخت ماموریت',
  update_mission: 'ویرایش ماموریت',
  delete_mission: 'حذف نرم ماموریت',
  update_mission_status: 'وبرایش وضعیت ماموریت',
  get_conditional_config: 'دریافت اطلاعات تنظیمات پایه ماموریت',
  get_mission_config: 'دریافت اطلاعات تنظیمات پایه ماموریت',
  calc_price: 'محاسبه قیمت یک ماموریت با اطلاعات اولیه',
  get_missions: 'دریافت لیست ماموریت',
  get_mission_by_id: 'دریافت جزییات یک ماموریت',

  // Campaign Management
  create_campaign: 'ساخت کمپین',
  get_campaigns: 'دریافت لیست کمپین',
  get_campaign_by_id: 'دریافت کمپین با جزیات',
  update_campaign: 'اپدیت کمپین',
  delete_campaign: 'حذف کمپین',
};

/**
 * Permission codes mapping
 */
export const PERMISSION_CODES: Record<PermissionName, string> = {
  // User Management
  view_all_users: 'um-1001',
  update_user_status: 'um-1002',
  view_providers: 'um-1003',
  update_provider_verification: 'um-1004',
  assign_role: 'um-1005',
  create_user: 'um-1006',
  create_group: 'um-1007',
  view_groups: 'um-1008',
  update_group: 'um-1009',
  delete_group: 'um-1010',
  manage_group_members: 'um-1011',
  create_permission: 'um-1012',
  get_permission_list: 'um-1013',
  update_permission: 'um-1014',
  delete_permission: 'um-1015',
  create_role: 'um-1016',
  get_role_list: 'um-1017',
  update_role: 'um-1018',
  delete_role: 'um-1019',
  assign_role_permission: 'um-1020',
  impersonate_user: 'um-1021',
  update_user: 'um-1022',

  // Mission Management
  create_mission: 'ms-2001',
  update_mission: 'ms-2002',
  delete_mission: 'ms-2003',
  update_mission_status: 'ms-2004',
  get_conditional_config: 'ms-2005',
  get_mission_config: 'ms-2006',
  calc_price: 'ms-2007',
  get_missions: 'ms-2008',
  get_mission_by_id: 'ms-2009',

  // Campaign Management
  create_campaign: 'ms-2010',
  get_campaigns: 'ms-2011',
  get_campaign_by_id: 'ms-2012',
  update_campaign: 'ms-2013',
  delete_campaign: 'ms-2014',
};

/**
 * Helper to get all permissions as array
 */
export const getAllPermissions = (): PermissionName[] => {
  return Object.keys(PERMISSION_DESCRIPTIONS) as PermissionName[];
};

/**
 * Helper to get permission description
 */
export const getPermissionDescription = (permission: PermissionName): string => {
  return PERMISSION_DESCRIPTIONS[permission] || permission;
};

/**
 * Helper to get permission code
 */
export const getPermissionCode = (permission: PermissionName): string => {
  return PERMISSION_CODES[permission] || '';
};
