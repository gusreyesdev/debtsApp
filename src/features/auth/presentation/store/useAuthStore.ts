import { create } from "zustand";
import { UserEntity } from "../../domain/entities/user.entity";
import { RegisterUseCase } from "../../application/register.usecase";
import { LoginUseCase } from "../../application/login.usecase";
import { CheckAuthUseCase } from "../../application/check-auth.usecase";
import { LogoutUseCase } from "../../application/logout.usecase";
import { AuthApiRepository } from "../../infrastructure/auth-api.repository";

type AuthStatus = "authenticated" | "not-authenticated" | "checking";

interface AuthState {
  user: UserEntity | null;
  token: string | null;
  authStatus: AuthStatus;

  register: (email: string, password: string, name: string) => Promise<boolean>;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  checkAuthStatus: () => Promise<boolean>;
}

const repository = new AuthApiRepository();
const registerUseCase = new RegisterUseCase(repository);
const loginUseCase = new LoginUseCase(repository);
const checkAuthUseCase = new CheckAuthUseCase(repository);
const logoutUseCase = new LogoutUseCase();

export const useAuthStore = create<AuthState>()((set) => ({
  user: null,
  token: null,
  authStatus: "checking",

  register: async (email: string, password: string, name: string) => {
    try {
      const { user, token } = await registerUseCase.execute({
        email,
        password,
        name,
      });

      localStorage.setItem("token", token);
      set({ user, token, authStatus: "authenticated" });
      return true;
    } catch (error) {
      console.error("Register error:", error);
      set({ user: null, token: null, authStatus: "not-authenticated" });
      return false;
    }
  },

  login: async (email: string, password: string) => {
    try {
      const { user, token } = await loginUseCase.execute({ email, password });

      localStorage.setItem("token", token);
      set({ user, token, authStatus: "authenticated" });
      return true;
    } catch (error) {
      console.error("Login error:", error);
      set({ user: null, token: null, authStatus: "not-authenticated" });
      return false;
    }
  },

  checkAuthStatus: async () => {
    try {
      const { user, token } = await checkAuthUseCase.execute();

      localStorage.setItem("token", token);
      set({ user, token, authStatus: "authenticated" });
      return true;
    } catch (error) {
      console.error("Check auth error:", error);
      localStorage.removeItem("token");
      set({ user: null, token: null, authStatus: "not-authenticated" });
      return false;
    }
  },

  logout: () => {
    logoutUseCase.execute();
    set({ user: null, token: null, authStatus: "not-authenticated" });
  },
}));
