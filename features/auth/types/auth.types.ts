export interface RegisterBusinessParams {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  phone?: string | null;
  businessName: string;
  businessCategory: string;
}

export interface RegisterBusinessMetadata {
  first_name: string;
  last_name: string;
  phone: string | null;
  user_type: "business";
  business_name: string;
  business_category: string;
}

export type LoginParams = {
  email: string;
  password: string;
};

export type ForgotPasswordParams = {
  email: string;
};

export type ResetPasswordParams = {
  password: string;
};
