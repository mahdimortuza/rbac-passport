// auth/interfaces/auth-user.interface.ts
export interface AuthUser {
  id: string;
  username: string;
  role: string;
  // add other user fields if needed
}

// auth/interfaces/jwt-payload.interface.ts
export interface JwtPayload {
  username: string;
  sub: string;
  role: string;
}
