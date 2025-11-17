export interface ErrorDefinition {
  key: string;
  message: string;
}

export const SYSTEM_ERRORS: Record<string, ErrorDefinition> = {
  VALIDATION_ERROR: {
    key: 'VALIDATION_ERROR',
    message: 'Some fields were not entered correctly',
  },
  UNAUTHORIZED: {
    key: 'UNAUTHORIZED',
    message: 'You need to login',
  },
  INTERNAL_SERVER_ERROR: {
    key: 'INTERNAL_SERVER_ERROR',
    message: 'Internal server error',
  },
  FETCH_ERROR: {
    key: 'FETCH_ERROR',
    message: 'Network error, check your internet connection',
  },
  UNKNOWN: {
    key: 'UNKNOWN',
    message: 'An unexpected error occurred',
  },

  BUSINESS_ERROR: {
    key: 'BUSINESS_ERROR',
    message: 'one the business rules was violated',
  },
};


export const POLICY_ERRORS: Record<string, ErrorDefinition> = {
  POLICY_NOT_FOUND: {
    key: 'POLICY_NOT_FOUND',
    message: 'Policy not found',
  },
};
