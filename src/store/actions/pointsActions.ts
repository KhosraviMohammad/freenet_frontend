import { Action } from 'redux';
import {
  OPEN_EDIT_POINT_DIALOG,
  CLOSE_EDIT_POINT_DIALOG,
  OPEN_CREATE_POINT_DIALOG,
  CLOSE_CREATE_POINT_DIALOG,
} from '@/store/types';

export interface OpenEditPointDialogAction extends Action<typeof OPEN_EDIT_POINT_DIALOG> {
  payload: string; // point id
  [key: string]: unknown;
}

export interface CloseEditPointDialogAction extends Action<typeof CLOSE_EDIT_POINT_DIALOG> {
  [key: string]: unknown;
}

export interface OpenCreatePointDialogAction extends Action<typeof OPEN_CREATE_POINT_DIALOG> {
  [key: string]: unknown;
}

export interface CloseCreatePointDialogAction extends Action<typeof CLOSE_CREATE_POINT_DIALOG> {
  [key: string]: unknown;
}

export type PointsAction = 
  | OpenEditPointDialogAction 
  | CloseEditPointDialogAction
  | OpenCreatePointDialogAction
  | CloseCreatePointDialogAction;

// Action creators
export const openEditPointDialog = (pointId: string): OpenEditPointDialogAction => ({
  type: OPEN_EDIT_POINT_DIALOG,
  payload: pointId,
});

export const closeEditPointDialog = (): CloseEditPointDialogAction => ({
  type: CLOSE_EDIT_POINT_DIALOG,
});

export const openCreatePointDialog = (): OpenCreatePointDialogAction => ({
  type: OPEN_CREATE_POINT_DIALOG,
});

export const closeCreatePointDialog = (): CloseCreatePointDialogAction => ({
  type: CLOSE_CREATE_POINT_DIALOG,
});

