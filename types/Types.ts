import { Dispatch, SetStateAction } from "react";

export interface LoginCompProps {
  email: string;
  setEmail: Dispatch<SetStateAction<string>>;
  password: string;
  setPassword: Dispatch<SetStateAction<string>>;
  handleSubmit: (e: React.SubmitEvent<HTMLFormElement>) => void;
}

export interface Product {
  id: string;
  name: string;
  price: string;
}
