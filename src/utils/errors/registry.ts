export interface ErrorDefinition {
  key: string;
  message: string;
}

export const SYSTEM_ERRORS: Record<string, ErrorDefinition> = {
  VALIDATION_ERROR: {
    key: 'VALIDATION_ERROR',
    message: 'بعضی از فیلدها به درستی وارد نشده اند',
  },
  UNAUTHORIZED: {
    key: 'UNAUTHORIZED',
    message: 'باید وارد سایت شوید',
  },
  INTERNAL_SERVER_ERROR: {
    key: 'INTERNAL_SERVER_ERROR',
    message: 'خطای سرور. لطفا دوباره تلاش کنید.',
  },
  FETCH_ERROR: {
    key: 'FETCH_ERROR',
    message: 'خطای شبکه. لطفا اتصال شبکه خود را بررسی کنید.',
  },
  UNKNOWN: {
    key: 'UNKNOWN',
    message: 'خطای غیرمنتظره. لطفا دوباره تلاش کنید.',
  },

  BUSINESS_ERROR: {
    key: 'BUSINESS_ERROR',
    message: 'یکی از قوانین بیسینس پیروی نشده است',
  },
};
