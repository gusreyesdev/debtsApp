import { UserEntity } from "./entities/user.entity";

export interface RegisterUserDto {
  email: string;
  password: string;
  name: string;
}

export interface LoginUserDto {
  email: string;
  password: string;
}

export interface AuthResponse {
  user: UserEntity;
  token: string;
}

export interface AuthRepository {
  register(registerDto: RegisterUserDto): Promise<AuthResponse>;
  login(loginDto: LoginUserDto): Promise<AuthResponse>;
  checkAuth(): Promise<AuthResponse>;
}
