import { User, UserWithRole } from './user';

export interface AddUserModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddUser: (user: Omit<User, 'id'>) => void;
}

export interface EditUserModalProps {
  isOpen: boolean;
  onClose: () => void;
  onUpdateUser: (userData: Partial<UserWithRole>) => void;
  user: UserWithRole | null;
}
