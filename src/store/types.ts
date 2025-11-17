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
  selectedPoint: string | null;
}

export const POINTS_INITIAL_STATE: PointsState = {
  editDialogOpen: false,
  selectedPoint: null,
};

// Points action types
export const OPEN_EDIT_POINT_DIALOG = 'OPEN_EDIT_POINT_DIALOG';
export const CLOSE_EDIT_POINT_DIALOG = 'CLOSE_EDIT_POINT_DIALOG';

