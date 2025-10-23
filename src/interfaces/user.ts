export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
}

export interface UserWithRole {
  _id: string;
  firstName: string;
  lastName: string;
  email: string;
  role: 'admin' | 'user' | 'moderator';
  createdAt: string;
  updatedAt: string;
}
