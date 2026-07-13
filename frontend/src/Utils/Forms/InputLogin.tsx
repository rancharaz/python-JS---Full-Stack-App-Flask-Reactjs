import React, {
  useState,
  ChangeEvent,
  FormEvent,
  useContext,
} from "react";

import type { ContactFormData, FormErrors } from "../Types/FormTypes";
import { validateForm } from "./FormValidation/ValidateForm";
import { ContactContext } from "../ApiService/ContactContext";


const InputLogin = () => {

  const context = useContext(ContactContext);

  if (!context) {
    throw new Error(
      "InputLogin must be wrapped inside ContactProvider"
    );
  }

  const { addContact } = context;


  const [formData, setFormData] = useState<ContactFormData>({
    firstName: "",
    middleName: "",
    lastName: "",
    gender: "Male",
    email: "",
    phoneNumber: "",
    address: "",
  });


  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);



  const handleChange = (
    e: ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {

    const { name, value } = e.target;


    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));


    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({
        ...prev,
        [name]: undefined,
      }));
    }
  };



  const handleSubmit = async (
    e: FormEvent<HTMLFormElement>
  ) => {

    e.preventDefault();


    const validationErrors = validateForm(formData);

    setErrors(validationErrors);


    if (Object.keys(validationErrors).length > 0) {
      return;
    }


    setIsSubmitting(true);


    try {

      const response = await addContact(formData);


      console.log(
        "Backend response:",
        response
      );


      alert(
        "Contact submitted successfully!"
      );


      // Reset form
      setFormData({
        firstName: "",
        middleName: "",
        lastName: "",
        gender: "Male",
        email: "",
        phoneNumber: "",
        address: "",
      });


    } catch (error) {

      console.error(
        "Submission failed:",
        error
      );

      alert(
        "Failed to submit contact"
      );

    } finally {

      setIsSubmitting(false);

    }
  };



  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 p-4">

      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md rounded-2xl bg-white p-8 shadow-xl border border-slate-100"
        noValidate
      >

        <h2 className="text-2xl font-bold text-slate-800 mb-6">
          Get in touch
        </h2>



        {/* First Name */}

        <div className="mb-5">

          <label className="block text-sm font-medium text-slate-700 mb-1.5">
            First Name
          </label>


          <input
            type="text"
            name="firstName"
            value={formData.firstName}
            onChange={handleChange}
            placeholder="John"
            className="w-full rounded-lg border px-3.5 py-2"
          />


          {errors.firstName && (
            <p className="text-red-600 text-sm mt-1">
              {errors.firstName}
            </p>
          )}

        </div>




        {/* Middle Name */}

        <div className="mb-5">

          <label className="block text-sm font-medium text-slate-700 mb-1.5">
            Middle Name
          </label>


          <input
            type="text"
            name="middleName"
            value={formData.middleName}
            onChange={handleChange}
            placeholder="A"
            className="w-full rounded-lg border px-3.5 py-2"
          />

        </div>





        {/* Last Name */}

        <div className="mb-5">

          <label className="block text-sm font-medium text-slate-700 mb-1.5">
            Last Name
          </label>


          <input
            type="text"
            name="lastName"
            value={formData.lastName}
            onChange={handleChange}
            placeholder="Smith"
            className="w-full rounded-lg border px-3.5 py-2"
          />


          {errors.lastName && (
            <p className="text-red-600 text-sm mt-1">
              {errors.lastName}
            </p>
          )}

        </div>





        {/* Gender */}

        <div className="mb-5">

          <label className="block text-sm font-medium text-slate-700 mb-1.5">
            Gender
          </label>


          <select
            name="gender"
            value={formData.gender}
            onChange={handleChange}
            className="w-full rounded-lg border px-3.5 py-2"
          >

            <option value="Male">
              Male
            </option>

            <option value="Female">
              Female
            </option>

            <option value="Other">
              Other
            </option>

          </select>

        </div>






        {/* Email */}

        <div className="mb-5">

          <label className="block text-sm font-medium text-slate-700 mb-1.5">
            Email
          </label>


          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="john@example.com"
            className="w-full rounded-lg border px-3.5 py-2"
          />


          {errors.email && (
            <p className="text-red-600 text-sm mt-1">
              {errors.email}
            </p>
          )}

        </div>






        {/* Phone */}

        <div className="mb-5">

          <label className="block text-sm font-medium text-slate-700 mb-1.5">
            Phone Number
          </label>


          <input
            type="text"
            name="phoneNumber"
            value={formData.phoneNumber}
            onChange={handleChange}
            placeholder="123456789"
            className="w-full rounded-lg border px-3.5 py-2"
          />


        </div>







        {/* Address */}

        <div className="mb-5">

          <label className="block text-sm font-medium text-slate-700 mb-1.5">
            Address
          </label>


          <textarea
            name="address"
            value={formData.address}
            onChange={handleChange}
            placeholder="123 Main Street"
            className="w-full rounded-lg border px-3.5 py-2"
          />

        </div>







        {/* Submit */}

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full rounded-lg bg-indigo-600 px-4 py-2.5 text-white font-semibold disabled:opacity-50"
        >

          {
            isSubmitting
              ? "Sending..."
              : "Submit Form"
          }

        </button>



      </form>

    </div>
  );
};


export default InputLogin;