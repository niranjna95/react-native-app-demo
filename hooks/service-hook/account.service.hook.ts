import { IOCTYPES } from '@/config/types';
import LoginModel from '@/models/login.model';
import ChangePasswordModel from '@/models/password.model';
import IUnitOfService from '@/services/interfaces/iunitof.service';
import { useMutation } from '@tanstack/react-query';
import { useContainer } from 'inversify-react';

const useLogin = () => {
  const unitOfService = useContainer().get<IUnitOfService>(IOCTYPES.IUnitOfService);

  const mutationFn = async (model: LoginModel) => {
    return unitOfService.AccountService.login(model);
  };

  return useMutation({
    mutationFn,
    onError: (error) => {
      return error;
    },
  });
};

const useChangePassword = () => {
  const unitOfService = useContainer().get<IUnitOfService>(IOCTYPES.IUnitOfService);

  const mutationFn = async (model: ChangePasswordModel) => {
    return unitOfService.AccountService.changePassword(model);
  };

  return useMutation({
    mutationFn,
    onError: (error) => {
      return error;
    },
  });
};

const useLogout = () => {
  const unitOfService = useContainer().get<IUnitOfService>(IOCTYPES.IUnitOfService);

  const mutationFn = async () => {
    return unitOfService.AccountService.logout();
  };

  return useMutation({
    mutationFn,
    onError: (error) => {
      return error;
    },
  });
};

export { useLogin, useChangePassword, useLogout };
