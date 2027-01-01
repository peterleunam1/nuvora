import { authService } from "../services/auth.service";
import { RegisterBusinessParams } from "../types/auth.types";

export default function useRegisterBusiness() {
  const handleRegisterBusiness = async (values: RegisterBusinessParams) => {
    try {
      await authService.registerBusiness(values);
    } catch (error) {
      throw error;
    }
  };

  return {
    registerBusiness: handleRegisterBusiness,
  };
}
