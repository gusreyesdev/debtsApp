import type { AuthRepository, AuthResponse } from "../domain/auth.repository";

export class CheckAuthUseCase {
  private readonly repository: AuthRepository;

  constructor(repository: AuthRepository) {
    this.repository = repository;
  }
  
  async execute(): Promise<AuthResponse> {
    return this.repository.checkAuth();
  }
}
