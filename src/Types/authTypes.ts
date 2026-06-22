import type { XpData } from "./xpTypes";

export interface RegisterPayload {
  userName: string;
  email: string;
  password: string;
  confirmPassword: string;
}

export interface RegisterResponse {
  message: string;
  success: boolean;
  xp: XpData;
}
