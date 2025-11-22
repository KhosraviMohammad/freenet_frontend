import {
  OPEN_EDIT_MISSION_DIALOG,
  CLOSE_EDIT_MISSION_DIALOG,
  OPEN_CREATE_MISSION_DIALOG,
  CLOSE_CREATE_MISSION_DIALOG,
  MISSIONS_INITIAL_STATE,
} from '@/store/types';
import { MissionsAction } from '@/store/actions/missionsActions';

export const missionsReducer = (state = MISSIONS_INITIAL_STATE, action: MissionsAction) => {
  switch (action.type) {
    case OPEN_EDIT_MISSION_DIALOG:
      return {
        ...state,
        editDialogOpen: true,
        selectedMission: 'payload' in action ? action.payload : null,
      };

    case CLOSE_EDIT_MISSION_DIALOG:
      return {
        ...state,
        editDialogOpen: false,
        selectedMission: null,
      };

    case OPEN_CREATE_MISSION_DIALOG:
      return {
        ...state,
        createDialogOpen: true,
      };

    case CLOSE_CREATE_MISSION_DIALOG:
      return {
        ...state,
        createDialogOpen: false,
      };

    default:
      return state;
  }
};

export default missionsReducer;

