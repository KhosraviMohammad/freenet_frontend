import {
  OPEN_EDIT_POINT_DIALOG,
  CLOSE_EDIT_POINT_DIALOG,
  POINTS_INITIAL_STATE,
} from '@/store/types';
import { PointsAction } from '@/store/actions/pointsActions';

export const pointsReducer = (state = POINTS_INITIAL_STATE, action: PointsAction) => {
  switch (action.type) {
    case OPEN_EDIT_POINT_DIALOG:
      return {
        ...state,
        editDialogOpen: true,
        selectedPoint: 'payload' in action ? action.payload : null,
      };

    case CLOSE_EDIT_POINT_DIALOG:
      return {
        ...state,
        editDialogOpen: false,
        selectedPoint: null,
      };

    default:
      return state;
  }
};

export default pointsReducer;

