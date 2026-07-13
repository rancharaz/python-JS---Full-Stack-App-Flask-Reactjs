import type { ContactFormData, FormErrors } from "../../Types/FormTypes";

export const validateForm = (formData: ContactFormData): FormErrors => {
  const tempErrors: FormErrors = {};

  if (!formData.firstName.trim()) {
    tempErrors.firstName = "First name is required.";
  }

  if (!formData.middleName.trim()) {
    tempErrors.middleName = "Middle name is required.";
  }

  if (!formData.lastName.trim()) {
    tempErrors.lastName = "Last name is required.";
  }

  if (!formData.gender) {
    tempErrors.gender = "Gender is required.";
  }

  if (!formData.email.trim()) {
    tempErrors.email = "Email is required.";
  } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
    tempErrors.email = "Please enter a valid email address.";
  }

  if (!formData.phoneNumber) {
    tempErrors.phoneNumber = "Phone number is required.";
  }

  if (!formData.address.trim()) {
    tempErrors.address = "Address is required.";
  }

  return tempErrors;
};

