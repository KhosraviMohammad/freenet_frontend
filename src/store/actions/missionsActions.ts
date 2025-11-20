import { Action } from 'redux';
import {
  OPEN_EDIT_MISSION_DIALOG,
  CLOSE_EDIT_MISSION_DIALOG,
  OPEN_CREATE_MISSION_DIALOG,
  CLOSE_CREATE_MISSION_DIALOG,
} from '@/store/types';

export interface OpenEditMissionDialogAction extends Action<typeof OPEN_EDIT_MISSION_DIALOG> {
  payload: string; // mission id
  [key: string]: unknown;
}

export interface CloseEditMissionDialogAction extends Action<typeof CLOSE_EDIT_MISSION_DIALOG> {
  [key: string]: unknown;
}

export interface OpenCreateMissionDialogAction extends Action<typeof OPEN_CREATE_MISSION_DIALOG> {
  [key: string]: unknown;
}

export interface CloseCreateMissionDialogAction extends Action<typeof CLOSE_CREATE_MISSION_DIALOG> {
  [key: string]: unknown;
}

export type MissionsAction = 
  | OpenEditMissionDialogAction 
  | CloseEditMissionDialogAction
  | OpenCreateMissionDialogAction
  | CloseCreateMissionDialogAction;

// Action creators
export const openEditMissionDialog = (missionId: string): OpenEditMissionDialogAction => ({
  type: OPEN_EDIT_MISSION_DIALOG,
  payload: missionId,
});

export const closeEditMissionDialog = (): CloseEditMissionDialogAction => ({
  type: CLOSE_EDIT_MISSION_DIALOG,
});

export const openCreateMissionDialog = (): OpenCreateMissionDialogAction => ({
  type: OPEN_CREATE_MISSION_DIALOG,
});

export const closeCreateMissionDialog = (): CloseCreateMissionDialogAction => ({
  type: CLOSE_CREATE_MISSION_DIALOG,
});

