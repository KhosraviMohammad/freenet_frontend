import {
  SET_AUTH_TOKENS,
  SET_AUTH_USER_DATA,
  CLEAR_AUTH,
  AUTH_INITIAL_STATE,
} from '@/store/types';
import { AuthAction } from '@/store/actions/authActions';

export const authReducer = (state = AUTH_INITIAL_STATE, action: AuthAction) => {
  switch (action.type) {
    case SET_AUTH_TOKENS:
      return {
        ...state,
        access_token: action.payload.access_token,
        refresh_token: action.payload.refresh_token,
        isAuthenticated: true,
      };

    case SET_AUTH_USER_DATA:
      return {
        ...state,
        user_permissions: action.payload.permissions ?? state.user_permissions,
        user_role: action.payload.role ?? state.user_role,
        user_id: action.payload.userId ?? state.user_id,
      };

    case CLEAR_AUTH:
      return AUTH_INITIAL_STATE;

    default:
      return state;
  }
};

export default authReducer;

