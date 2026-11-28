export type Role = 'ADMIN' | 'CUSTOMER';

export interface AuthUser {
  id: number;
  nombre: string;
  email: string;
  role: Role;
}

export interface AuthData {
  token: string;
  user: AuthUser;
}

export interface TokenPayload {
  id: number;
  nombre: string;
  email: string;
  role: Role;
  exp: number;
}
