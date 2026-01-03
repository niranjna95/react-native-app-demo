import { IOCTYPES } from '@/config/types';
import IUnitOfService from '@/services/interfaces/iunitof.service';
import { useQuery } from '@tanstack/react-query';
import { useContainer } from 'inversify-react';

const useGetAllCountries = (enabled: boolean = true) => {
  const unitOfService = useContainer().get<IUnitOfService>(IOCTYPES.IUnitOfService);

  return useQuery({
    queryKey: ['CountryService.getAllCountries'],
    queryFn: async () => {
      return await unitOfService.CountryService.getAllCountries();
    },
    enabled: enabled,
  });
};

const useGetAllStates = (enabled: boolean = true) => {
  const unitOfService = useContainer().get<IUnitOfService>(IOCTYPES.IUnitOfService);

  return useQuery({
    queryKey: ['CountryService.getAllStates'],
    queryFn: async () => {
      return await unitOfService.CountryService.getAllStates();
    },
    enabled: enabled,
  });
};

export { useGetAllCountries, useGetAllStates };
