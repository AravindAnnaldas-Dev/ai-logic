import { LoginCompProps } from "@/types/Types";

const LoginComp = ({
  email,
  setEmail,
  password,
  setPassword,
  handleSubmit,
}: LoginCompProps) => {
  return (
    <div className="w-full max-w-110 p-6 border border-[#aaaaaa] rounded-2xl flex flex-col justify-start items-start gap-8 shadow-2xl">
      <h1 className="w-full text-center text-2xl font-bold">Welcome back!</h1>

      <form
        onSubmit={handleSubmit}
        className="w-full flex flex-col justify-start items-start gap-4"
      >
        <div className="w-full flex flex-col justify-start items-start gap-2">
          <label htmlFor="email">Email:</label>
          <input
            type="email"
            name="email"
            id="email"
            className="w-full p-2 rounded-lg border border-black"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="w-full flex flex-col justify-start items-start gap-2">
          <label htmlFor="password">Password:</label>
          <input
            type="password"
            name="password"
            id="password"
            className="w-full p-2 rounded-lg border border-black"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <button
          type="submit"
          className="px-4 py-2 rounded-lg border border-black mx-auto cursor-pointer"
        >
          Submit
        </button>
      </form>
    </div>
  );
};

export default LoginComp;
