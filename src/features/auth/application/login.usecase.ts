import type {
  AuthRepository,
  AuthResponse,
  LoginUserDto,
} from "../domain/auth.repository";

export class LoginUseCase {
  private readonly repository: AuthRepository;

  constructor(repository: AuthRepository) {
    this.repository = repository;
  }

  async execute(loginDto: LoginUserDto): Promise<AuthResponse> {
    return this.repository.login(loginDto);
  }
}
