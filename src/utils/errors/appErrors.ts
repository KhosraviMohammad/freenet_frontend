import { SYSTEM_ERRORS } from "./registry";
import { ErrorDefinition } from "./registry";

export interface AppError {
  name: string;
  key: string;
  message: string;
  extra?: unknown;
  data?: unknown;
}



export function createError({key, message, extra, data}: {key: string, message: string, extra?: unknown, data?: unknown}): AppError {
  return {name: 'AppError', key, message, extra, data};
}

// Normalize various RTK Query error shapes into a consistent AppError-like object
export function extractAppError(err: unknown): AppError | null {
  if (!err) return null;
  if (typeof err === 'object' && err !== null) {
    const errorObj = err as Record<string, unknown>;
    if (errorObj.name === 'AppError') return err as AppError;
    if (errorObj.key && errorObj.message) return err as AppError;
  }
  return {
    name: 'AppError',
    key: SYSTEM_ERRORS.UNKNOWN.key,
    message: (err as Error)?.message || SYSTEM_ERRORS.UNKNOWN.message
  };
}

// Map known backend error keys to user-friendly messages
export function getReadableError(err: unknown): string | null {
  const appErr = extractAppError(err);
  if (!appErr) return null;
  switch (appErr.key) {
    case 'INTERNAL_SERVER_ERROR':
      return 'خطای سرور. لطفا دوباره تلاش کنید.';
    default:
      return appErr.message || 'خطای غیرمنتظره. لطفا دوباره تلاش کنید.';
  }
}


export function parseValidationMessages(messages: string[]): Record<string, unknown> {
  const result: Record<string, unknown> = {};

  for (const msg of messages) {
    const parts = msg.split(" ");          // ["user.name", "must", "be", "string"]
    const fieldPath = parts[0];            // "user.name"
    const errorMsg = parts.slice(1).join(" "); // "must be string"

    const pathParts = fieldPath.split(".");

    const lastIndex = pathParts.length - 1;
    const nestedObj = pathParts.slice(0, -1).reduce((acc: Record<string, unknown>, part: string) => {
      return (acc[part] = acc[part] || {}) as Record<string, unknown>;
    }, result);

    nestedObj[pathParts[lastIndex]] = errorMsg;
  }

  return result;
}

export function isErrorGroup(err: unknown, groupErrors: Record<string, ErrorDefinition>): boolean {
  const appErr = extractAppError(err);
  if (!appErr) return false;
  for (const error of Object.values(groupErrors)) {
    if (appErr.key === error.key) {
      return true;
    }
  }
  return false;
}



export function convertBusinessError(error: unknown, errorGroup: Record<string, ErrorDefinition>): ErrorDefinition | null {
  const appError = extractAppError(error);
  if (!appError) return null;
  
  if (appError.key === SYSTEM_ERRORS.BUSINESS_ERROR.key) {
    const extra = appError?.data as { key?: string } | undefined;
    const backendKey = extra?.key;
    if (backendKey && backendKey in errorGroup) {
      return errorGroup[backendKey as keyof typeof errorGroup];
    }
  }
  return null;
};
