import { Action } from 'redux';
import {
  SET_HEADER_TITLE,
  CLEAR_HEADER,
} from '@/store/types';

export interface SetHeaderTitleAction extends Action<typeof SET_HEADER_TITLE> {
  payload: string | null;
  [key: string]: unknown;
}

export interface ClearHeaderAction extends Action<typeof CLEAR_HEADER> {
  [key: string]: unknown;
}

export type HeaderAction = SetHeaderTitleAction | ClearHeaderAction;

// Action creators
export const setHeaderTitle = (title: string | null): SetHeaderTitleAction => ({
  type: SET_HEADER_TITLE,
  payload: title,
});

export const clearHeader = (): ClearHeaderAction => ({
  type: CLEAR_HEADER,
});

