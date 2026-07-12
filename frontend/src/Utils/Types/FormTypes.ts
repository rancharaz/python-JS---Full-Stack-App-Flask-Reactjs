export interface FormData {
  firstName: string;
  middleName: string;
  lastName: string;
  gender: "Male" | "Female" | "Other";
  email: string;
  phoneNumber: number;
  address: string;
}

export interface FormErrors {
  firstName?: string;
  middleName?: string;
  lastName?: string;
  gender?: string;
  email?: string;
  phoneNumber?: string;
  address?: string;
  department?: string;
}