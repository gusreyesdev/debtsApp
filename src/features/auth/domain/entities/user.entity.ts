interface UserFromObjectProps {
  id: string;
  email: string;
  name: string | null;
  createdAt: string | Date;
  updatedAt: string | Date;
}

export class UserEntity {
  public id: string;
  public email: string;
  public name: string;
  public createdAt: Date;
  public updatedAt: Date;

  constructor(
    id: string,
    email: string,
    name: string,
    createdAt: Date,
    updatedAt: Date
  ) {
    this.id = id;
    this.email = email;
    this.name = name;
    this.createdAt = createdAt;
    this.updatedAt = updatedAt;
  }

  static fromObject(object: UserFromObjectProps): UserEntity {
    const { id, email, name, createdAt, updatedAt } = object;

    if (!id) throw new Error("User id is required");
    if (!email) throw new Error("User email is required");
    if (!name) throw new Error("User name is required");
    if (!createdAt) throw new Error("User createdAt is required");
    if (!updatedAt) throw new Error("User updatedAt is required");

    return new UserEntity(
      id,
      email,
      name,
      new Date(createdAt),
      new Date(updatedAt)
    );
  }
}
