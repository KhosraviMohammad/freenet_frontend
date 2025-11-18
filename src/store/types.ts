// Store types and interfaces
// Example:
// export interface AuthState {
//   user: User | null;
//   token: string | null;
//   isAuthenticated: boolean;
// }

// Placeholder - add your types here
// StoreState can be extended when needed
export type StoreState = Record<string, unknown>;

// Header types
export interface HeaderState {
  title: string | null;
}

export const HEADER_INITIAL_STATE: HeaderState = {
  title: null,
};

// Header action types
export const SET_HEADER_TITLE = 'SET_HEADER_TITLE';
export const CLEAR_HEADER = 'CLEAR_HEADER';

// Points types
export interface PointsState {
  editDialogOpen: boolean;
  createDialogOpen: boolean;
  selectedPoint: string | null;
}

export const POINTS_INITIAL_STATE: PointsState = {
  editDialogOpen: false,
  createDialogOpen: false,
  selectedPoint: null,
};

// Points action types
export const OPEN_EDIT_POINT_DIALOG = 'OPEN_EDIT_POINT_DIALOG';
export const CLOSE_EDIT_POINT_DIALOG = 'CLOSE_EDIT_POINT_DIALOG';
export const OPEN_CREATE_POINT_DIALOG = 'OPEN_CREATE_POINT_DIALOG';
export const CLOSE_CREATE_POINT_DIALOG = 'CLOSE_CREATE_POINT_DIALOG';

// Point types types
export interface PointTypesState {
  editDialogOpen: boolean;
  createDialogOpen: boolean;
  selectedPointType: string | null;
}

export const POINT_TYPES_INITIAL_STATE: PointTypesState = {
  editDialogOpen: false,
  createDialogOpen: false,
  selectedPointType: null,
};

// Point types action types
export const OPEN_EDIT_POINT_TYPE_DIALOG = 'OPEN_EDIT_POINT_TYPE_DIALOG';
export const CLOSE_EDIT_POINT_TYPE_DIALOG = 'CLOSE_EDIT_POINT_TYPE_DIALOG';
export const OPEN_CREATE_POINT_TYPE_DIALOG = 'OPEN_CREATE_POINT_TYPE_DIALOG';
export const CLOSE_CREATE_POINT_TYPE_DIALOG = 'CLOSE_CREATE_POINT_TYPE_DIALOG';

// Confirmation dialog types
export interface ConfirmationDialogState {
  open: boolean;
  title: string;
  message: string;
  onConfirm: (() => void) | null;
  onCancel: (() => void) | null;
}

export const CONFIRMATION_DIALOG_INITIAL_STATE: ConfirmationDialogState = {
  open: false,
  title: '',
  message: '',
  onConfirm: null,
  onCancel: null,
};

// Confirmation dialog action types
export const OPEN_CONFIRMATION_DIALOG = 'OPEN_CONFIRMATION_DIALOG';
export const CLOSE_CONFIRMATION_DIALOG = 'CLOSE_CONFIRMATION_DIALOG';

