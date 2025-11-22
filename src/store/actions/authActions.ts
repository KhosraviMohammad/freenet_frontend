import { Action } from 'redux';
import {
  SET_AUTH_TOKENS,
  SET_AUTH_USER_DATA,
  CLEAR_AUTH,
} from '@/store/types';
import { TokenStorage } from '@/interfaces/auth';

export interface SetAuthTokensAction extends Action<typeof SET_AUTH_TOKENS> {
  payload: TokenStorage;
  [key: string]: unknown;
}

export interface SetAuthUserDataAction extends Action<typeof SET_AUTH_USER_DATA> {
  payload: {
    permissions?: string[];
    role?: string | null;
    userId?: string | null;
  };
  [key: string]: unknown;
}

export interface ClearAuthAction extends Action<typeof CLEAR_AUTH> {
  [key: string]: unknown;
}

export type AuthAction = 
  | SetAuthTokensAction 
  | SetAuthUserDataAction
  | ClearAuthAction;

// Action creators
export const setAuthTokens = (tokens: TokenStorage): SetAuthTokensAction => ({
  type: SET_AUTH_TOKENS,
  payload: tokens,
});

export const setAuthUserData = (data: {
  permissions?: string[];
  role?: string | null;
  userId?: string | null;
}): SetAuthUserDataAction => ({
  type: SET_AUTH_USER_DATA,
  payload: data,
});

export const clearAuth = (): ClearAuthAction => ({
  type: CLEAR_AUTH,
});

