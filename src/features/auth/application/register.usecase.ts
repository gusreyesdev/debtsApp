import type {
  AuthRepository,
  AuthResponse,
  RegisterUserDto,
} from "../domain/auth.repository";

export class RegisterUseCase {
  private readonly repository: AuthRepository;

  constructor(repository: AuthRepository) {
    this.repository = repository;
  }

  async execute(registerDto: RegisterUserDto): Promise<AuthResponse> {
    return this.repository.register(registerDto);
  }
}
