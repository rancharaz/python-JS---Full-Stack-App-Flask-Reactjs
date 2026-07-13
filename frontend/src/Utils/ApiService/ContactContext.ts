import { createContext } from "react";
import type { ContactContextType } from "../Types/FormTypes";

export const ContactContext =
  createContext<ContactContextType | null>(null);