import { ContactContext } from "./ContactContext";
import type {
  ContactProviderProps,
  ContactFormData,
  Contact,
} from "../Types/FormTypes";


export const ContactProvider = ({
  children
}: ContactProviderProps) => {

  const addContact = async (
    formData: ContactFormData
  ): Promise<Contact> => {

    const response = await fetch(
      "http://127.0.0.1:5000/create_contact",
      {
        method: "POST",
        headers:{
          "Content-Type":"application/json",
        },
        body: JSON.stringify(formData),
      }
    );


    if(!response.ok){
      throw new Error("Failed to create contact");
    }


    return await response.json();
  };


  return (
    <ContactContext.Provider value={{addContact}}>
      {children}
    </ContactContext.Provider>
  );
};