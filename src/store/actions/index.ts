// Export all action creators here
// Example:
// export * from './auth';
// export * from './user';

// Placeholder - add your actions here
export const placeholderAction = () => ({ type: 'PLACEHOLDER' });

// Header actions
export { setHeaderTitle, clearHeader } from './headerActions';

// Points actions
export { 
  openEditPointDialog, 
  closeEditPointDialog,
  openCreatePointDialog,
  closeCreatePointDialog,
} from './pointsActions';

// Confirmation dialog actions
export { openConfirmationDialog, closeConfirmationDialog } from './confirmationDialogActions';

