import { Action } from 'redux';
import {
  OPEN_EDIT_POINT_TYPE_DIALOG,
  CLOSE_EDIT_POINT_TYPE_DIALOG,
  OPEN_CREATE_POINT_TYPE_DIALOG,
  CLOSE_CREATE_POINT_TYPE_DIALOG,
} from '@/store/types';

export interface OpenEditPointTypeDialogAction extends Action<typeof OPEN_EDIT_POINT_TYPE_DIALOG> {
  payload: string; // point type id
  [key: string]: unknown;
}

export interface CloseEditPointTypeDialogAction extends Action<typeof CLOSE_EDIT_POINT_TYPE_DIALOG> {
  [key: string]: unknown;
}

export interface OpenCreatePointTypeDialogAction extends Action<typeof OPEN_CREATE_POINT_TYPE_DIALOG> {
  [key: string]: unknown;
}

export interface CloseCreatePointTypeDialogAction extends Action<typeof CLOSE_CREATE_POINT_TYPE_DIALOG> {
  [key: string]: unknown;
}

export type PointTypesAction = 
  | OpenEditPointTypeDialogAction 
  | CloseEditPointTypeDialogAction
  | OpenCreatePointTypeDialogAction
  | CloseCreatePointTypeDialogAction;

// Action creators
export const openEditPointTypeDialog = (pointTypeId: string): OpenEditPointTypeDialogAction => ({
  type: OPEN_EDIT_POINT_TYPE_DIALOG,
  payload: pointTypeId,
});

export const closeEditPointTypeDialog = (): CloseEditPointTypeDialogAction => ({
  type: CLOSE_EDIT_POINT_TYPE_DIALOG,
});

export const openCreatePointTypeDialog = (): OpenCreatePointTypeDialogAction => ({
  type: OPEN_CREATE_POINT_TYPE_DIALOG,
});

export const closeCreatePointTypeDialog = (): CloseCreatePointTypeDialogAction => ({
  type: CLOSE_CREATE_POINT_TYPE_DIALOG,
});

