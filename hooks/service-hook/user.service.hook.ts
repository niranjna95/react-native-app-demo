import { IOCTYPES } from '@/config/types';
import IUnitOfService from '@/services/interfaces/iunitof.service';
import { useQuery } from '@tanstack/react-query';
import { useContainer } from 'inversify-react';

const useGetCurrentUser = (enabled: boolean = true) => {
  const unitOfService = useContainer().get<IUnitOfService>(IOCTYPES.IUnitOfService);

  return useQuery({
    queryKey: ['UserService.getCurrentUser'],
    queryFn: async () => {
      return await unitOfService.UserService.getCurrentUser();
    },
    enabled: enabled,
  });
};

export { useGetCurrentUser };
