import { ReactNode } from "react";

export interface ContactFormData {
  firstName: string;
  middleName: string;
  lastName: string;
  gender: "Male" | "Female" | "Other";
  email: string;
  phoneNumber: string;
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

export interface Contact {
  id: number;
  firstName: string;
  middleName: string;
  lastName: string;
  gender: "Male" | "Female" | "Other";
  email: string;
  phoneNumber: string;
  address: string;
}

export interface ContactProviderProps {
  children: ReactNode;
}

export interface ContactContextType {
  addContact: (formData: ContactFormData) => Promise<Contact>;
}