import {
  SET_HEADER_TITLE,
  CLEAR_HEADER,
  HEADER_INITIAL_STATE,
} from '@/store/types';
import { HeaderAction } from '@/store/actions/headerActions';

export const headerReducer = (state = HEADER_INITIAL_STATE, action: HeaderAction) => {
  switch (action.type) {
    case SET_HEADER_TITLE:
      return { ...state, title: 'payload' in action ? action.payload : null };

    case CLEAR_HEADER:
      return { ...state, title: HEADER_INITIAL_STATE.title };

    default:
      return state;
  }
};

export default headerReducer;

