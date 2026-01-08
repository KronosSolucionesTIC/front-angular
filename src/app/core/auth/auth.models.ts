export interface LoginRequest {
  username: string;
  password: string;
}

export interface LoginResponse {
  success: boolean;
  message: string;
  data: {
    userId: string;
    username: string;
    canAccessMenu: boolean;
  };
  errorCode: string | null;
}
