import { UserEntity } from "../../domain/entities/user.entity";

export class UserMapper {
  static fromApiToEntity(apiUser: {
    id: string;
    email: string;
    name: string;
    createdAt: string;
    updatedAt: string;
  }): UserEntity {
    return UserEntity.fromObject({
      id: apiUser.id,
      email: apiUser.email,
      name: apiUser.name,
      createdAt: apiUser.createdAt,
      updatedAt: apiUser.updatedAt,
    });
  }
}
