export interface IJWTPayload {
  sub: string;
  login: string;
  role: string;
  displayName?: string;
}
