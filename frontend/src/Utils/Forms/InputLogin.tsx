import React, { useState, ChangeEvent, FormEvent } from "react";
import type { FormData, FormErrors } from "../Types/FormTypes";
import { validateForm } from "./FormValidation/ValidateForm";
const InputLogin = () => {
  // 2. State Initialization with Strict Generics
  const [formData, setFormData] = useState<FormData>({
    firstName: "",
    middleName: "",
    lastName: "",
    gender: "Male",
    email: "",
    phoneNumber: 0,
    address: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  // 3. Type-Safe Change Handler
  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value, type } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]:
        type === "checkbox" ? (e.target as HTMLInputElement).checked : value,
    }));

    // Clear specific input errors inline during typing
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  // 4. Form Validation Engine

  // 5. Type-Safe Submission Handler
  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const validationErrors = validateForm(formData);

    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setIsSubmitting(true);

    try {
      // Simulate API Operation Network Delay
      await new Promise((resolve) => setTimeout(resolve, 1500));

      console.log("Payload verified and sent:", formData);
      alert("Form submitted successfully!");
    } catch (error) {
      console.error("Submission failed:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 p-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md rounded-2xl bg-white p-8 shadow-xl shadow-slate-200/50 border border-slate-100"
        noValidate
      >
        <h2 className="text-2xl font-bold text-slate-800 tracking-tight mb-6">
          Get in touch
        </h2>

        {/* Text Input Block */}
        <div className="mb-5">
          <label
            htmlFor="username"
            className="block text-sm font-medium text-slate-700 mb-1.5"
          >
            Full Name
          </label>
          <input
            id="username"
            type="text"
            name="username"
            value={formData.firstName}
            onChange={handleChange}
            className={`w-full rounded-lg border px-3.5 py-2 text-sm text-slate-900 transition-all duration-200 placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
              errors.firstName
                ? "border-red-300 bg-red-50/30 focus:border-red-500 focus:ring-red-200"
                : "border-slate-300 focus:border-indigo-500 focus:ring-indigo-100"
            }`}
            placeholder="John Doe"
          />
          {errors.middleName && (
            <p className="mt-1.5 text-xs font-medium text-red-600">
              {errors.middleName}
            </p>
          )}
        </div>

        {/* Email Input Block */}
        <div className="mb-5">
          <label
            htmlFor="email"
            className="block text-sm font-medium text-slate-700 mb-1.5"
          >
            Email Address
          </label>
          <input
            id="email"
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className={`w-full rounded-lg border px-3.5 py-2 text-sm text-slate-900 transition-all duration-200 placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
              errors.email
                ? "border-red-300 bg-red-50/30 focus:border-red-500 focus:ring-red-200"
                : "border-slate-300 focus:border-indigo-500 focus:ring-indigo-100"
            }`}
            placeholder="you@example.com"
          />
          {errors.email && (
            <p className="mt-1.5 text-xs font-medium text-red-600">
              {errors.email}
            </p>
          )}
        </div>
        {/* Dynamic Action Button */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isSubmitting ? "Sending..." : "Submit Form"}
        </button>
      </form>
    </div>
  );
};
export default InputLogin;
