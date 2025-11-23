export const CAMPAIGN_ERRORS = {
    // Campaign Errors
    CAMPAIGN_NOT_FOUND: {
      code: '400',
      message: 'کمپین یافت نشد',
      key: 'CAMPAIGN_NOT_FOUND',
    },
    CAMPAIGN_TITLE_REQUIRED: {
      code: '400',
      message: 'عنوان کمپین الزامی است',
      key: 'CAMPAIGN_TITLE_REQUIRED',
    },
    CAMPAIGN_DATE_INVALID: {
      code: '400',
      message: 'تاریخ شروع باید کوچک‌تر از تاریخ پایان باشد',
      key: 'CAMPAIGN_DATE_INVALID',
    },
    CAMPAIGN_DATE_REQUIRED: {
      code: '400',
      message: 'تاریخ شروع و پایان کمپین الزامی است',
      key: 'CAMPAIGN_DATE_REQUIRED',
    },
    SUPLAYER_ID_REQUIRED: {
      code: '400',
      message: 'شناسه ساپلایر الزامی است',
      key: 'SUPLAYER_ID_REQUIRED',
    },
    // Campaign Group Errors
    CAMPAIGN_GROUP_NOT_FOUND: {
      code: '400',
      message: 'گروه کمپین یافت نشد',
      key: 'CAMPAIGN_GROUP_NOT_FOUND',
    },
    CAMPAIGN_GROUP_TITLE_REQUIRED: {
      code: '400',
      message: 'عنوان گروه کمپین الزامی است',
      key: 'CAMPAIGN_GROUP_TITLE_REQUIRED',
    },
    CAMPAIGN_GROUP_DESCRIPTION_REQUIRED: {
      code: '400',
      message: 'توضیحات گروه کمپین الزامی است',
      key: 'CAMPAIGN_GROUP_DESCRIPTION_REQUIRED',
    },
  
    // Campaign Mission Errors
    CAMPAIGN_MISSION_NOT_FOUND: {
      code: '400',
      message: 'رابطه کمپین-ماموریت یافت نشد',
      key: 'CAMPAIGN_MISSION_NOT_FOUND',
    },
    CAMPAIGN_MISSION_ALREADY_EXISTS: {
      code: '400',
      message: 'ماموریت قبلاً به این کمپین اضافه شده است',
      key: 'CAMPAIGN_MISSION_ALREADY_EXISTS',
    },
    MISSION_NOT_FOUND: {
      code: '400',
      message: 'ماموریت یافت نشد',
      key: 'MISSION_NOT_FOUND',
    },
  
    // Campaign Status Errors
    CAMPAIGN_STATUS_INVALID: {
      code: '400',
      message: 'وضعیت کمپین معتبر نیست',
      key: 'CAMPAIGN_STATUS_INVALID',
    },
    CAMPAIGN_STATUS_CANNOT_CHANGE: {
      code: '400',
      message: 'وضعیت کمپین قابل تغییر نیست',
      key: 'CAMPAIGN_STATUS_CANNOT_CHANGE',
    },
    CAMPAIGN_CANNOT_BE_DELETED: {
      code: '400',
      message: 'کمپین قابل حذف نیست زیرا دارای ماموریت است',
      key: 'CAMPAIGN_CANNOT_BE_DELETED',
    },
    CAMPAIGN_CANNOT_BE_DELETED_STATUS: {
      code: '400',
      message: 'کمپین فقط در وضعیت لغو شده قابل حذف است',
      key: 'CAMPAIGN_CANNOT_BE_DELETED_STATUS',
    },
    CAMPAIGN_MISSIONS_CANNOT_CHANGE: {
      code: '400',
      message: 'امکان تغییر Mission‌ها فقط در وضعیت PENDING وجود دارد',
      key: 'CAMPAIGN_MISSIONS_CANNOT_CHANGE',
    },
    CAMPAIGN_REQUIRES_MISSIONS: {
      code: '400',
      message: 'برای تغییر وضعیت به بررسی، کمپین باید حداقل یک ماموریت داشته باشد',
      key: 'CAMPAIGN_REQUIRES_MISSIONS',
    },
  };
  