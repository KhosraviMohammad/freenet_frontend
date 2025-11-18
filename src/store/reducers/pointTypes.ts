import {
  OPEN_EDIT_POINT_TYPE_DIALOG,
  CLOSE_EDIT_POINT_TYPE_DIALOG,
  OPEN_CREATE_POINT_TYPE_DIALOG,
  CLOSE_CREATE_POINT_TYPE_DIALOG,
  POINT_TYPES_INITIAL_STATE,
} from '@/store/types';
import { PointTypesAction } from '@/store/actions/pointTypesActions';

export const pointTypesReducer = (state = POINT_TYPES_INITIAL_STATE, action: PointTypesAction) => {
  switch (action.type) {
    case OPEN_EDIT_POINT_TYPE_DIALOG:
      return {
        ...state,
        editDialogOpen: true,
        selectedPointType: 'payload' in action ? action.payload : null,
      };

    case CLOSE_EDIT_POINT_TYPE_DIALOG:
      return {
        ...state,
        editDialogOpen: false,
        selectedPointType: null,
      };

    case OPEN_CREATE_POINT_TYPE_DIALOG:
      return {
        ...state,
        createDialogOpen: true,
      };

    case CLOSE_CREATE_POINT_TYPE_DIALOG:
      return {
        ...state,
        createDialogOpen: false,
      };

    default:
      return state;
  }
};

export default pointTypesReducer;

