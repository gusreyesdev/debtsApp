import { debtsApi } from "@/config/api/debtsApi";
import type {
  AuthRepository,
  AuthResponse,
  LoginUserDto,
  RegisterUserDto,
} from "../domain/auth.repository";
import type { AuthResponseRaw } from "./interfaces/auth-response.interface";
import { UserMapper } from "./mappers/user.mapper";

export class AuthApiRepository implements AuthRepository {
  async register(registerDto: RegisterUserDto): Promise<AuthResponse> {
    try {
      const { data } = await debtsApi.post<AuthResponseRaw>(
        "/auth/register",
        registerDto
      );

      const user = UserMapper.fromApiToEntity(data.user);

      return {
        user,
        token: data.token,
      };
    } catch (error: unknown) {
      if (error instanceof Error && "response" in error) {
        const axiosError = error as {
          response?: { data?: { error?: string } };
        };
        if (axiosError.response?.data?.error) {
          throw new Error(axiosError.response.data.error);
        }
      }
      throw new Error("Error registering user");
    }
  }

  async login(loginDto: LoginUserDto): Promise<AuthResponse> {
    try {
      const { data } = await debtsApi.post<AuthResponseRaw>(
        "/auth/login",
        loginDto
      );

      const user = UserMapper.fromApiToEntity(data.user);

      return {
        user,
        token: data.token,
      };
    } catch (error: unknown) {
      if (error instanceof Error && "response" in error) {
        const axiosError = error as {
          response?: { data?: { error?: string } };
        };
        if (axiosError.response?.data?.error) {
          throw new Error(axiosError.response.data.error);
        }
      }
      throw new Error("Invalid credentials");
    }
  }

  async checkAuth(): Promise<AuthResponse> {
    const token = localStorage.getItem("token");
    if (!token) {
      throw new Error("No token found");
    }

    try {
      const { data } = await debtsApi.get<AuthResponseRaw>(
        "/auth/check-status"
      );

      const user = UserMapper.fromApiToEntity(data.user);

      return {
        user,
        token: data.token,
      };
    } catch {
      localStorage.removeItem("token");
      throw new Error("Invalid token");
    }
  }
}
