"use client";

import { useState } from "react";
import LoginComp from "@/components/LoginComp";
import Cookies from "js-cookie";
import { useRouter } from "next/navigation";

const Login = () => {
  const router = useRouter();

  const [email, setEmail] = useState("admin@test.com");
  const [password, setPassword] = useState("admin123");

  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!email.trim() && !password.trim()) return;

    const cookiesEmail = Cookies.get("email");
    const cookiesPass = Cookies.get("password");

    Cookies.set("email", email);
    Cookies.set("password", password);

    if (!cookiesEmail && !password) return;

    if (cookiesEmail === email && cookiesPass === password) {
      router.push("/products");
    }
  };

  return (
    <div className="w-full h-dvh flex justify-center items-center">
      <LoginComp
        email={email}
        setEmail={setEmail}
        password={password}
        setPassword={setPassword}
        handleSubmit={handleSubmit}
      />
    </div>
  );
};

export default Login;
