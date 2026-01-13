import { useQuery } from "@tanstack/react-query";
import { debtsApi } from "@/config/api/debtsApi";
import { UserEntity } from "@/features/auth/domain/entities/user.entity";

interface UserFromAPI {
  id: string;
  email: string;
  name: string;
  createdAt: string;
  updatedAt: string;
}

interface UseUsersOptions {
  excludeMe: boolean;
}

const getUsers = async (options: UseUsersOptions): Promise<UserEntity[]> => {
  const { data } = await debtsApi.get<UserFromAPI[]>(
    `/auth/users?excludeMe=${options.excludeMe}`
  );
  return data.map((user) => UserEntity.fromObject(user));
};

export const useUsers = (options: UseUsersOptions) => {
  return useQuery({
    queryKey: ["users", options.excludeMe],
    queryFn: () => getUsers(options),
    staleTime: 1000 * 60
  });
};
