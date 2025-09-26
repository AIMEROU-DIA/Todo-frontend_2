export interface TaskDto {
  id?: number;
  title: string;
  description: string;
  completed: boolean;
}

export interface LoginDto {
  username: string;
  password: string;
}

export interface RegisterDto {
  username: string;
  email: string;
  password: string;
}

export interface User {
  username: string;
  email: string;
}