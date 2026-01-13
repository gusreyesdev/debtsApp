export class LogoutUseCase {
  async execute(): Promise<void> {
    localStorage.removeItem("token");
  }
}
